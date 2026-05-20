import { NextRequest, NextResponse } from "next/server";
import { checkOverlap } from "@/lib/store/bookingStore";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const roomId = searchParams.get("roomId");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");

  if (!roomId || !checkIn || !checkOut) {
    return NextResponse.json(
      { error: "roomId, checkIn, and checkOut are required" },
      { status: 400 }
    );
  }

  if (checkIn >= checkOut) {
    return NextResponse.json(
      { available: false, reason: "Ngày trả phòng phải sau ngày nhận phòng." },
      { status: 200 }
    );
  }

  const today = new Date().toISOString().split("T")[0];
  if (checkIn < today) {
    return NextResponse.json(
      { available: false, reason: "Ngày nhận phòng không thể là ngày trong quá khứ." },
      { status: 200 }
    );
  }

  const hasOverlap = checkOverlap(roomId, checkIn, checkOut);
  if (hasOverlap) {
    return NextResponse.json(
      { available: false, reason: "Phòng đã được đặt trong khoảng thời gian này." },
      { status: 200 }
    );
  }

  return NextResponse.json({ available: true });
}
