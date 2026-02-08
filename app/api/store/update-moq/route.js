import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";
import authSeller from "@/middlewares/authSeller";

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const storeId = await authSeller(user.id);
    if (!storeId) {
      return NextResponse.json({ error: "Not allowed" }, { status: 403 });
    }

    const { productId, moq } = await req.json();

    if (!productId || !Number.isInteger(moq) || moq < 1) {
      return NextResponse.json(
        { error: "MOQ must be an integer ≥ 1" },
        { status: 400 },
      );
    }

    await prisma.product.update({
      where: {
        id: productId,
        storeId,
      },
      data: { moq },
    });

    return NextResponse.json({ message: "MOQ updated" });
  } catch (error) {
    console.error("MOQ UPDATE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update MOQ" },
      { status: 500 },
    );
  }
}
