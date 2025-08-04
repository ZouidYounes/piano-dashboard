import { NextResponse } from "next/server";
import { fetchPianoData } from "@/lib/pianoClient";

export async function GET() {
  try {
    const data = await fetchPianoData();
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error fetching Piano data:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
