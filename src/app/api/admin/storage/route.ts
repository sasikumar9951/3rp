import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { uploadToS3, getSignedimages } from "@/lib/s3";
import { nanoid } from "nanoid";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    const where = projectId
      ? projectId === "none" || projectId === "master"
        ? { projectId: null }
        : { projectId }
      : undefined;

    const storages = await prisma.storage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        project: {
          select: { id: true, projectId: true, title: true },
        },
      },
    });

    const items = storages.map((item) => ({
      id: item.id,
      filename: item.filename,
      filepathins3: item.filepathins3,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      project: item.project,
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Failed to fetch storage items", error);
    return NextResponse.json(
      { error: "Failed to fetch files" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const filename = (formData.get("filename") as string | null)?.trim();
    const rawProjectId = (formData.get("projectId") as string | null)?.trim(); // Project primary key (uuid) or empty
    const projectId =
      rawProjectId && rawProjectId.length > 0 ? rawProjectId : null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    if (!filename) {
      return NextResponse.json(
        { error: "Filename is required" },
        { status: 400 }
      );
    }
    // If projectId is provided, ensure project exists
    if (projectId) {
      const project = await prisma.project.findUnique({
        where: { id: projectId },
      });
      if (!project) {
        return NextResponse.json(
          { error: "Project not found" },
          { status: 404 }
        );
      }
    }

    const originalExt = file.name.includes(".")
      ? file.name.split(".").pop()
      : undefined;
    const safeExt = originalExt ? `.${originalExt}` : "";
    const key = `files/${nanoid()}${safeExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    await uploadToS3({
      path: key,
      file: buffer,
      mimetype: (file as any).type || "application/octet-stream",
    });

    const created = await prisma.storage.create({
      data: {
        filename,
        filepathins3: key,
        projectId: projectId ?? null,
      },
      include: {
        project: { select: { id: true, projectId: true, title: true } },
      },
    });

    const signedUrl = await getSignedimages(key, 3600);

    return NextResponse.json(
      {
        message: "File uploaded successfully",
        item: { ...created, signedUrl },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("File upload error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to upload file" },
      { status: 500 }
    );
  }
}
