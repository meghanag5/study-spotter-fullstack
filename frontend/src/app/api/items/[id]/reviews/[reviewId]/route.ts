import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Item from "@/models/Item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

type RouteContext = {
  params: Promise<{ id: string; reviewId: string }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const { id, reviewId } = await params;
  const body = await req.json();

  const item = await Item.findById(id);

  if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }

  const review = item.reviews.id(reviewId);

  if (!review) {
    return NextResponse.json({ message: "Review not found" }, { status: 404 });
  }

  if (review.createdBy !== session.user.email) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  review.text = body.text;
  review.rating = body.rating;

  await item.save();

  return NextResponse.json({ message: "Review updated", item }, { status: 200 });
}

export async function DELETE(_: Request, { params }: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const { id, reviewId } = await params;
  const item = await Item.findById(id);

  if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }

  const review = item.reviews.id(reviewId);

  if (!review) {
    return NextResponse.json({ message: "Review not found" }, { status: 404 });
  }

  if (review.createdBy !== session.user.email) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  review.deleteOne();
  await item.save();

  return NextResponse.json({ message: "Review deleted" }, { status: 200 });
}