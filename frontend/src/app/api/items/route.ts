import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Item from "@/models/Item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import User from "@/models/User";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }


  const body = await req.json();

  await connectMongoDB();

  let placeId = "";

  try {
    const googleRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
        `${body.cafeName} ${body.address}`
      )}&inputtype=textquery&fields=place_id&key=${process.env.GOOGLE_API_KEY}`
    );

    const googleData = await googleRes.json();
    placeId = googleData.candidates?.[0]?.place_id || "";
  } catch (err) {
    console.error("Google placeId fetch failed:", err);
  }

  const existingItem = await Item.findOne({
      cafeName: body.cafeName.trim(),
      address: body.address.trim(),
  });

  let item;

  if (existingItem) {
    if (body.review) {
      existingItem.reviews.push({
        text: body.review,
        rating: body.rating,
        createdBy: session.user.email,
        createdAt: new Date(),
      });
    }

  existingItem.category = body.category || existingItem.category;

  existingItem.amenities = {
        wifi: body.amenities.includes("WiFi"),
        quiet: body.amenities.includes("Quiet"),
        outlets: body.amenities.includes("Outlets"),
        outdoorSeating: body.amenities.includes("Outdoor Seating"),
        petFriendly: body.amenities.includes("Pet Friendly"),
        goodCoffee: body.amenities.includes("Good Coffee"),
      };

      item  = await existingItem.save();
    } else {
      item = await Item.create({
      cafeName: body.cafeName,
      address: body.address,
      category: body.category,
      createdBy: session.user.email,
      amenities: {
        wifi: body.amenities.includes("WiFi"),
        quiet: body.amenities.includes("Quiet"),
        outlets: body.amenities.includes("Outlets"),
        outdoorSeating: body.amenities.includes("Outdoor Seating"),
        petFriendly: body.amenities.includes("Pet Friendly"),
        goodCoffee: body.amenities.includes("Good Coffee"),
      },
      reviews: body.review
        ? [
            {
              text: body.review,
              rating: body.rating,
              createdBy: session.user.email,
              createdAt: new Date(),
            },
          ]
        : [],
    });
  }

  
  if (body.isFavorite) {
  const user = await User.findOne({ email: session.user.email });

  if (!user) {
    console.log("USER NOT FOUND");
  } else {
    user.favorites = user.favorites || [];
    user.favorites.push(item._id);

    await user.save();

    console.log("UPDATED FAVORITES:", user.favorites);
  }
}

  return NextResponse.json(item, { status: existingItem ? 200 : 201 });
}
export async function GET() {
  await connectMongoDB();

  const items = await Item.find().sort({ createdAt: -1 });

  return NextResponse.json(items, { status: 200 });
}