import { NextResponse } from "next/server";
import { MOCK_ROOMS } from "@/lib/data/mock";

export async function GET() {
  // TODO: swap MOCK_ROOMS with Firestore query when credentials are configured
  return NextResponse.json({ rooms: MOCK_ROOMS });
}
