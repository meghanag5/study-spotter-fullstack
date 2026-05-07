import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ placeId: string }>
};

export async function GET(_request: Request, {params}: RouteContext) {
    try {
        const {placeId} = await params;
        const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,rating,website,url,formatted_phone_number,opening_hours,reviews&key=${process.env.GOOGLE_API_KEY}`;
        const res = await fetch(url);
        const data = await res.json();
        return NextResponse.json(data, {status: 200});
    } catch ( error ) {
        console.error("Google Place Details error: ", error);
        return NextResponse.json(
            { message: "Failed to fetch place details" },
            { status: 500}
        );
    }
}