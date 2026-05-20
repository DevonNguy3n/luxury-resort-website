import { NextRequest, NextResponse } from "next/server";
import { addBooking, checkOverlap, getBookingsByUser, cancelBooking } from "@/lib/store/bookingStore";
import { MOCK_ROOMS } from "@/lib/data/mock";
import type { Booking, BookingFormData } from "@/lib/types";

// ─── GET /api/bookings?userId=xxx ─────────────────────────────────────────────
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }
  const bookings = getBookingsByUser(userId);
  return NextResponse.json({ bookings });
}

// ─── POST /api/bookings ───────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  let body: BookingFormData & { userId: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Basic server-side validation
  const required = ["roomId", "checkIn", "checkOut", "adults", "firstName", "lastName", "email", "phone"];
  for (const field of required) {
    if (!body[field as keyof typeof body]) {
      return NextResponse.json({ error: `Thiếu trường bắt buộc: ${field}` }, { status: 400 });
    }
  }

  if (body.checkIn >= body.checkOut) {
    return NextResponse.json({ error: "Ngày trả phòng phải sau ngày nhận phòng." }, { status: 400 });
  }

  const today = new Date().toISOString().split("T")[0];
  if (body.checkIn < today) {
    return NextResponse.json({ error: "Ngày nhận phòng không thể là quá khứ." }, { status: 400 });
  }

  // Check availability (atomic-style within single process)
  const hasOverlap = checkOverlap(body.roomId, body.checkIn, body.checkOut);
  if (hasOverlap) {
    return NextResponse.json({ error: "Phòng đã được đặt trong khoảng thời gian này. Vui lòng chọn ngày khác." }, { status: 409 });
  }

  // Find room data
  const room = MOCK_ROOMS.find((r) => r.id === body.roomId || r.slug === body.roomId);
  if (!room) {
    return NextResponse.json({ error: "Phòng không tồn tại." }, { status: 404 });
  }

  // Calculate total
  const ci = new Date(body.checkIn);
  const co = new Date(body.checkOut);
  const nights = Math.round((co.getTime() - ci.getTime()) / (1000 * 60 * 60 * 24));
  const totalPrice = room.pricePerNight * nights;

  const booking: Booking = {
    id: `bk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userId: body.userId || "guest",
    userEmail: body.email,
    userName: `${body.firstName} ${body.lastName}`,
    userPhone: body.phone,
    roomId: room.id,
    roomTitle: room.title,
    roomImage: room.images[0],
    checkIn: body.checkIn,
    checkOut: body.checkOut,
    nights,
    adults: Number(body.adults),
    children: Number(body.children || 0),
    totalPrice,
    status: "confirmed",
    specialRequests: body.specialRequests,
    createdAt: new Date().toISOString(),
  };

  addBooking(booking);

  return NextResponse.json({ booking }, { status: 201 });
}

// ─── DELETE /api/bookings?bookingId=xxx&userId=xxx ────────────────────────────
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const bookingId = searchParams.get("bookingId");
  const userId = searchParams.get("userId");

  if (!bookingId || !userId) {
    return NextResponse.json({ error: "bookingId and userId are required" }, { status: 400 });
  }

  const success = cancelBooking(bookingId, userId);
  if (!success) {
    return NextResponse.json({ error: "Không tìm thấy booking hoặc bạn không có quyền hủy." }, { status: 404 });
  }

  return NextResponse.json({ message: "Hủy đặt phòng thành công." });
}
