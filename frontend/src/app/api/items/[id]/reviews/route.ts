import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Item from "@/models/Item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function POST(req: Request, { params }: any) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  await connectMongoDB();

  const updatedItem = await Item.findByIdAndUpdate(
    params.id,
    {
      $push: {
        reviews: {
          text: body.text,
          rating: body.rating,
          createdBy: session.user.email,
          createdAt: new Date(),
        },
      },
    },
    { new: true }
  );

  return NextResponse.json(updatedItem);
}