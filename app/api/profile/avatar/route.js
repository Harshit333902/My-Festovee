import { NextResponse } from "next/server";
import imagekit from "@/configs/imageKit";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Fetch current user
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { image: true, imageFileId: true },
    });

    // Upload new image
    const buffer = Buffer.from(await file.arrayBuffer());

    const upload = await imagekit.upload({
      file: buffer,
      fileName: `avatar-${session.user.id}-${Date.now()}.jpg`,
      folder: "/avatars",
    });

    // 🔥 Delete old ImageKit avatar (if exists)
    if (user?.imageFileId) {
      try {
        await imagekit.deleteFile(user.imageFileId);
      } catch (err) {
        console.warn("Old avatar deletion failed:", err.message);
        // Non-fatal — never block user
      }
    }

    // Save new image
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        image: upload.url,
        imageFileId: upload.fileId,
      },
    });

    return NextResponse.json({
      image: upload.url,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}
