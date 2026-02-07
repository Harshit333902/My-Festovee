import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { authAdmin } from "@/lib/authAdmin";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email || !authAdmin(session.user.email)) {
      return NextResponse.json({ error: "Not Authorized" }, { status: 401 });
    }

    const orders = await prisma.order.count();
    const stores = await prisma.store.count();
    const products = await prisma.product.count();

    const allOrders = await prisma.order.findMany({
      select: {
        createdAt: true,
        total: true,
      },
    });

    const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);

    const dashboardData = {
      orders,
      stores,
      products,
      revenue: totalRevenue.toFixed(2),
      allOrders,
    };

    return NextResponse.json({ dashboardData });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 },
    );
  }
}
