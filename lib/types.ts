export interface Room {
  id: string;
  slug: string;
  title: string;
  category: "deluxe" | "executive" | "suite" | "villa" | "penthouse";
  description: string;
  longDescription: string;
  area: number;
  capacity: number;
  beds: string;
  view: string;
  floor: string;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  highlights: string[];
  available: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  userPhone: string;
  roomId: string;
  roomTitle: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "canceled" | "completed";
  specialRequests?: string;
  createdAt: string;
}

export interface BookingFormData {
  roomId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface AvailabilityResult {
  available: boolean;
  reason?: string;
}
