import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// Ensure user exists (shared helper)
async function ensureUser(session) {
  let user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name ?? "User",
        image: session.user.image ?? "/profile_pic1.jpg",
        cart: {},
      },
    });
  }

  return user;
}

// Update user cart
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { cart } = await request.json();

    await ensureUser(session);

    await prisma.user.update({
      where: { id: session.user.id },
      data: { cart },
    });

    return NextResponse.json({ message: "Cart Updated" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update cart" },
      { status: 400 },
    );
  }
}

// Get user cart
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await ensureUser(session);

    return NextResponse.json({ cart: user.cart ?? {} });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 400 },
    );
  }
}
