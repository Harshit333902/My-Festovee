import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { authAdmin } from "@/lib/authAdmin";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email || !authAdmin(session.user.email)) {
      return NextResponse.json({ error: "Not authorized" }, { status: 401 });
    }

    const { coupon } = await request.json();
    coupon.code = coupon.code.toUpperCase();

    const createdCoupon = await prisma.coupon.create({
      data: coupon,
    });

    await inngest.send({
      name: "app/coupon.expired",
      data: {
        code: createdCoupon.code,
        expires_at: createdCoupon.expiresAt,
      },
    });

    return NextResponse.json({ message: "Coupon added successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 },
    );
  }
}

// Delete coupon
export async function DELETE(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email || !authAdmin(session.user.email)) {
      return NextResponse.json({ error: "Not authorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");

    if (!code) {
      return NextResponse.json(
        { error: "Missing coupon code" },
        { status: 400 },
      );
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code },
    });

    if (!coupon) {
      return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
    }

    await prisma.coupon.delete({ where: { code } });

    return NextResponse.json({ message: "Coupon deleted successfully" });
  } catch (error) {
    console.error("DELETE coupon error:", error);
    return NextResponse.json(
      { error: "Database connection error" },
      { status: 500 },
    );
  }
}

// Get all coupons
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email || !authAdmin(session.user.email)) {
      return NextResponse.json({ error: "Not authorized" }, { status: 401 });
    }

    const coupons = await prisma.coupon.findMany();
    return NextResponse.json({ coupons });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 },
    );
  }
}
