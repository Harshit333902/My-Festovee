import { NextResponse } from "next/server";
import imagekit from "@/configs/imageKit";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import authSeller from "@/middlewares/authSeller";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const storeId = await authSeller(session.user.id);
    if (!storeId) {
      return NextResponse.json({ error: "Not a seller" }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Fetch current store logo
    const store = await prisma.store.findUnique({
      where: { id: storeId },
      select: { logo: true },
    });

    const buffer = Buffer.from(await file.arrayBuffer());

    // Upload new logo
    const upload = await imagekit.upload({
      file: buffer,
      fileName: `store-logo-${storeId}-${Date.now()}.jpg`,
      folder: "/stores/logos",
    });

    // Delete old logo (best-effort)
    if (store?.logo) {
      const oldFileId = store.logo.split("/").pop()?.split(".")[0];
      try {
        if (oldFileId) {
          await imagekit.deleteFile(oldFileId);
        }
      } catch (err) {
        console.warn("Old store logo deletion failed:", err.message);
      }
    }

    await prisma.store.update({
      where: { id: storeId },
      data: { logo: upload.url },
    });

    return NextResponse.json({
      logo: upload.url,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Store logo upload failed" },
      { status: 500 },
    );
  }
}
