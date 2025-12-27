import { NextRequest, NextResponse } from "next/server";
import { uploadToS3, getPublicUrl, getSignedimages } from "@/lib/s3";
import { nanoid } from "nanoid";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const files = formData.getAll("images") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    const uploadPromises = files.map(async (file) => {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        throw new Error(`${file.name} is not a valid image file`);
      }

      // Generate unique filename
      const fileExtension = file.name.split(".").pop();
      const uniqueFilename = `projects/${nanoid()}.${fileExtension}`;

      // Convert file to buffer
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Upload to S3
      await uploadToS3({
        path: uniqueFilename,
        file: buffer,
        mimetype: file.type,
      });

      const imageUrlSigned = await getSignedimages(uniqueFilename, 86400);
      // Generate public URL that never expires
      const imageUrl = await getPublicUrl(uniqueFilename);

      return {
        imageUrl,
        imageUrlSigned,
      };
    });

    const uploadedUrls = await Promise.all(uploadPromises);

    return NextResponse.json({
      success: true,
      urls: uploadedUrls,
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload images" },
      { status: 500 }
    );
  }
}
