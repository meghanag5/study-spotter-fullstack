import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Item from "@/models/Item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const items = await Item.find({
    "reviews.createdBy": session.user.email,
  });

  const userReviews = items.flatMap((item) =>
    item.reviews
      .filter((r: any) => r.createdBy === session?.user?.email)
      .map((r: any) => ({
        _id: r._id,
        itemId: item._id,
        cafeName: item.cafeName,
        text: r.text,
        rating: r.rating,
        createdAt: r.createdAt,
      }))
  );

  return NextResponse.json(userReviews);
}