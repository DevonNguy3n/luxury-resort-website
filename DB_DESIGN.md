# DB_DESIGN.md

## Overview
This document defines the **Firebase Firestore** data model for the luxury resort website. It focuses on two primary collections – `rooms` and `bookings` – and provides a robust strategy for **availability checking** to prevent double‑booking of the same room on overlapping dates.

---

## 1. Collections & Document Structure

### 1.1 `rooms`
| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `name` | `string` | Human‑readable room name (e.g., "Deluxe Ocean View"). | `"Deluxe Ocean View"` |
| `pricePerNight` | `number` (USD) | Base price for one night. | `250` |
| `areaSqM` | `number` | Size of the room in square meters. | `45` |
| `capacity` | `number` | Maximum number of guests. | `4` |
| `images` | `array<string>` | URLs to pictures stored in Firebase Storage (or CDN). | `["https://.../room1.jpg", "https://.../room2.jpg"]` |
| `amenities` | `array<string>` | List of amenities (e.g., `"WiFi"`, `"Private Balcony"`). | `["WiFi", "Air‑Conditioner", "Mini Bar"]` |
| `slug` | `string` | URL‑friendly identifier used for routing (`/rooms/[slug]`). | `"deluxe-ocean-view"` |
| `createdAt` | `timestamp` | Document creation timestamp.
| `updatedAt` | `timestamp` | Last update timestamp.

**Indexes**: Firestore automatically indexes each field. For search pages that filter by price, capacity, or amenities you may need **composite indexes** (see Section 2).

---

### 1.2 `bookings`
| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `userId` | `string` | UID of the Firebase Auth user who made the reservation. | `"Ue9Kf9..."` |
| `roomId` | `reference` → `rooms/{roomId}` | Reference to the booked room document. | `rooms/abc123` |
| `checkIn` | `timestamp` | First night (inclusive). | `2026‑07‑01T15:00:00Z` |
| `checkOut` | `timestamp` | Departure day (exclusive). | `2026‑07‑05T11:00:00Z` |
| `totalPrice` | `number` | Calculated `pricePerNight * nights`. | `1000` |
| `status` | `string` (enum) | `"pending"`, `"confirmed"`, `"canceled"`, `"completed"`. |
| `createdAt` | `timestamp` | When the booking was created.
| `updatedAt` | `timestamp` | Last status change.

**Optional Sub‑collection**: For audit trail, a `history` sub‑collection can store status changes.

---

## 2. Required Composite Indexes
| Collection | Fields (ascending/descending) | Reason |
|------------|-------------------------------|--------|
| `rooms` | `pricePerNight ASC`, `capacity ASC` | Filtering on price & capacity on the rooms list page. |
| `bookings` | `roomId ASC`, `checkIn ASC`, `checkOut ASC` | Required for the **availability query** (see Section 3). |

Create these indexes via the Firestore console or `firestore.indexes.json`.

---

## 3. Availability Check Logic
The goal is to guarantee that **no two bookings overlap** for the same `roomId`. The algorithm runs **client‑side** inside a Cloud Function or within a transactional write to keep the operation atomic.

### 3.1 Query for Overlapping Bookings
```ts
// Pseudo‑code (TypeScript)
const overlapping = await db.collection('bookings')
  .where('roomId', '==', roomRef)
  .where('status', 'in', ['pending', 'confirmed']) // ignore cancelled/completed
  .where('checkOut', '>', checkIn)   // existing booking ends after requested check‑in
  .where('checkIn', '<', checkOut)   // existing booking starts before requested check‑out
  .get();
```
If `overlapping.empty` → the room is free for the requested period.

### 3.2 Atomic Booking Creation (Transaction)
```ts
await db.runTransaction(async (t) => {
  const overlapSnap = await t.get(
    db.collection('bookings')
      .where('roomId', '==', roomRef)
      .where('status', 'in', ['pending', 'confirmed'])
      .where('checkOut', '>', checkIn)
      .where('checkIn', '<', checkOut)
  );

  if (!overlapSnap.empty) {
    throw new Error('Room already booked for the selected dates');
  }

  // Compute total price
  const nights = (checkOut.toDate().getTime() - checkIn.toDate().getTime()) / (1000*60*60*24);
  const totalPrice = roomData.pricePerNight * nights;

  const bookingRef = db.collection('bookings').doc();
  t.set(bookingRef, {
    userId,
    roomId: roomRef,
    checkIn,
    checkOut,
    totalPrice,
    status: 'pending',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  });
});
```
Because the read & write happen inside **the same transaction**, any concurrent request will see the same snapshot and abort if it detects an overlap, effectively preventing race conditions.

### 3.3 Edge Cases & Optimisation
| Situation | Handling |
|-----------|----------|
| **Same‑day check‑in & check‑out** (e.g., `checkIn = 2026‑07‑01`, `checkOut = 2026‑07‑02`) | Overlap query treats `checkOut` as exclusive, so two bookings can share the same checkout day without conflict. |
| **Long‑running client requests** | Prefer moving the logic to a **Callable Cloud Function** (`firebase.functions().httpsCallable('createBooking')`) to keep the transaction on the server side. |
| **High traffic (many concurrent bookings)** | Use **sharding** – store a small “availability” document per date‑range per room that is also updated within the same transaction, reducing the need to scan the entire `bookings` collection. |

---

## 4. Security Rules (Suggested Draft)
```rules
service cloud.firestore {
  match /databases/{database}/documents {
    // Rooms are read‑only for all users
    match /rooms/{roomId} {
      allow read: if true; // public site
      allow write: if false; // admin only (use custom claim)
    }

    // Bookings – only the owner can read/write their pending/confirmed bookings
    match /bookings/{bookingId} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid &&
                    request.resource.data.status == 'pending';

      allow read, update, delete: if request.auth != null &&
                                 resource.data.userId == request.auth.uid &&
                                 (resource.data.status in ['pending', 'confirmed']);
    }
  }
}
```
* Enforce `status` transition logic in Cloud Functions to avoid client tampering.
* Use **custom claims** (`admin: true`) for privileged users who may edit `rooms`.

---

## 5. Recommendations & Next Steps
1. **Implement the transaction logic** as a Firebase Callable Cloud Function (`createBooking`).
2. **Add a nightly Cloud Scheduler job** that moves `pending` bookings older than 15 minutes to `canceled` if payment hasn't been completed (helps free slots).
3. **Create the composite indexes** listed in Section 2 via the console or `firebase firestore:indexes`.
4. **Add unit tests** (using the Firebase Emulator Suite) that simulate concurrent booking attempts on the same room/date range.
5. **Document the indexes** in `firestore.indexes.json` and keep it version‑controlled alongside the repo.

---

*Prepared by the Senior Analyst (DeepSeek) – ready for hand‑off to the Front‑end team and Cloud‑Function developers.*
