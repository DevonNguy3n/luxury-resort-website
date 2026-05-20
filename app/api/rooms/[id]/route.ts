import { NextResponse } from "next/server";
import { MOCK_ROOMS } from "@/lib/data/mock";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const room = MOCK_ROOMS.find((r) => r.slug === params.id || r.id === params.id);
  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }
  return NextResponse.json({ room });
}
