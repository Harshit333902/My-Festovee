import { NextResponse } from "next/server";
import imagekit from "@/configs/imageKit";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { authAdmin } from "@/lib/authAdmin";

export async function POST(request) {
  try {
    // Auth: must be logged in
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Authorization: must be admin
    const isAdmin = await authAdmin();
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Parse multipart form
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Fetch current admin image (if any)
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        image: true,
        imageFileId: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Upload new image to ImageKit
    const buffer = Buffer.from(await file.arrayBuffer());

    const upload = await imagekit.upload({
      file: buffer,
      fileName: `admin-avatar-${session.user.id}-${Date.now()}.jpg`,
      folder: "/admins/avatars",
    });

    // Best-effort delete old avatar
    if (user.imageFileId) {
      try {
        await imagekit.deleteFile(user.imageFileId);
      } catch (err) {
        // Non-fatal by design
        console.warn("Old admin avatar deletion failed:", err.message);
      }
    }

    // Persist new avatar
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        image: upload.url,
        imageFileId: upload.fileId,
      },
    });

    // Respond
    return NextResponse.json({
      image: upload.url,
    });
  } catch (err) {
    console.error("ADMIN LOGO UPLOAD ERROR:", err);
    return NextResponse.json(
      { error: "Admin avatar upload failed" },
      { status: 500 },
    );
  }
}
