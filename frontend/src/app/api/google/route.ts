import { NextResponse } from "next/server";

export async function GET() {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=coffee+in+Athens+GA&key=${process.env.GOOGLE_API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Google API error:", error);
    return NextResponse.json(
      { message: "Failed to fetch places" },
      { status: 500 }
    );
  }
}