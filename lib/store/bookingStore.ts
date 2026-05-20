// In-memory store for bookings (used when Firebase is not configured).
// This persists across API calls within the same Node.js process lifecycle.
import type { Booking } from "@/lib/types";
import { MOCK_BOOKINGS } from "@/lib/data/mock";

// In production: replace with Firestore collection reference.
const bookingStore: Booking[] = [...MOCK_BOOKINGS];

export function getAllBookings(): Booking[] {
  return [...bookingStore];
}

export function getBookingsByUser(userId: string): Booking[] {
  return bookingStore.filter((b) => b.userId === userId);
}

export function getBookingsByRoom(roomId: string): Booking[] {
  return bookingStore.filter(
    (b) => b.roomId === roomId && (b.status === "pending" || b.status === "confirmed")
  );
}

export function addBooking(booking: Booking): void {
  bookingStore.push(booking);
}

export function cancelBooking(bookingId: string, userId: string): boolean {
  const idx = bookingStore.findIndex((b) => b.id === bookingId && b.userId === userId);
  if (idx === -1) return false;
  bookingStore[idx] = { ...bookingStore[idx], status: "canceled" };
  return true;
}

/** Check if [reqCheckIn, reqCheckOut) overlaps with any existing booking for this room. */
export function checkOverlap(roomId: string, checkIn: string, checkOut: string): boolean {
  const existing = getBookingsByRoom(roomId);
  return existing.some((b) => {
    // Overlap condition: existing.checkOut > reqCheckIn AND existing.checkIn < reqCheckOut
    return b.checkOut > checkIn && b.checkIn < checkOut;
  });
}
