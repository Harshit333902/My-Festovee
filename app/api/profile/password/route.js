import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { currentPassword, newPassword } = await req.json();

    /* ================= BASIC VALIDATION ================= */
    if (!newPassword || typeof newPassword !== "string") {
      return NextResponse.json(
        { error: "New password is required" },
        { status: 400 },
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { password: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    /* ================= USER ALREADY HAS PASSWORD ================= */
    if (user.password) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Current password is required" },
          { status: 400 },
        );
      }

      const isCurrentValid = await bcrypt.compare(
        currentPassword,
        user.password,
      );

      if (!isCurrentValid) {
        return NextResponse.json(
          { error: "Invalid current password" },
          { status: 400 },
        );
      }

      // ❌ Prevent reusing the same password
      const isSameAsOld = await bcrypt.compare(newPassword, user.password);

      if (isSameAsOld) {
        return NextResponse.json(
          { error: "New password must be different from the current password" },
          { status: 400 },
        );
      }
    }

    /* ================= SET / UPDATE PASSWORD ================= */
    const hashed = await bcrypt.hash(newPassword, 12); // 12 rounds = good balance

    await prisma.user.update({
      where: { id: session.user.id },
      data: { password: hashed },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Password update error:", error);
    return NextResponse.json(
      { error: "Failed to update password" },
      { status: 500 },
    );
  }
}
