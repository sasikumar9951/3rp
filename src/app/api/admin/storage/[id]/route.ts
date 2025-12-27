import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getSignedimages } from "@/lib/s3";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const item = await prisma.storage.findUnique({ where: { id } });
    if (!item) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const signedUrl = await getSignedimages(item.filepathins3, 3600);
    return NextResponse.json({ signedUrl });
  } catch (error) {
    console.error("Failed to get signed url", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
