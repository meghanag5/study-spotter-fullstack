import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import User from "@/models/User";
import Item from "@/models/Item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const user = await User.findOne({ email: session.user.email });

  if (!user) {
    return NextResponse.json([], { status: 200 });
  }

  const favorites = await Item.find({
    _id: { $in: user.favorites || [] },
  });

  return NextResponse.json(favorites, { status: 200 });
}
export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const { itemId } = await request.json();

  if (!itemId) {
    return NextResponse.json({ error: "Item ID is required" }, { status: 400 });
  }

  const user = await User.findOne({ email: session.user.email });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  user.favorites = user.favorites.filter(
    (favoriteId: any) => favoriteId.toString() !== itemId
  );

  await user.save();

  return NextResponse.json(
    { message: "Favorite removed successfully" },
    { status: 200 }
  );
}