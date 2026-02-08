import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    // 1️⃣ Not logged in → real 401
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // 2️⃣ Role check (NOT an auth error)
    const storeId = await authSeller(session.user.id);

    if (!storeId) {
      return NextResponse.json({
        isSeller: false,
        storeInfo: null,
      });
    }

    // 3️⃣ Fetch store info
    const storeInfo = await prisma.store.findUnique({
      where: { id: storeId },
    });

    return NextResponse.json({
      isSeller: true,
      storeInfo,
    });
  } catch (error) {
    console.error("IS-SELLER ERROR:", error);
    return NextResponse.json(
      { error: "Failed to check seller status" },
      { status: 500 },
    );
  }
}
