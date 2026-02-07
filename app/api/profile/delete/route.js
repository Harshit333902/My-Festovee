import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

export async function DELETE() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // delete safely (no crash if missing)
  const result = await prisma.user.deleteMany({
    where: { id: session.user.id },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { error: "User already deleted or not found" },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true });
}
