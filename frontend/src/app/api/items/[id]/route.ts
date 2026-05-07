import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Item from "@/models/Item";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_: Request, { params }: RouteContext) {
  await connectMongoDB();

  const { id } = await params;
  const item = await Item.findById(id);

  if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }

  return NextResponse.json(item, { status: 200 });
}

export async function PUT(req: Request, { params }: RouteContext) {
  await connectMongoDB();

  const { id } = await params;
  const body = await req.json();

  const updated = await Item.findByIdAndUpdate(id, body, {
    new: true,
  });

  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: RouteContext) {
  await connectMongoDB();

  const { id } = await params;
  await Item.findByIdAndDelete(id);

  return NextResponse.json({ message: "Deleted" });
}