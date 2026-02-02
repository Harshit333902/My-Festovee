import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q || q.length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  const products = await prisma.product.findMany({
    where: {
      name: { contains: q, mode: "insensitive" },
    },
    select: { name: true },
    take: 6,
  });

  const categories = await prisma.product.findMany({
    where: {
      category: { contains: q, mode: "insensitive" },
    },
    distinct: ["category"],
    select: { category: true },
    take: 4,
  });

  const suggestions = [
    ...products.map((p) => ({ type: "product", value: p.name })),
    ...categories.map((c) => ({ type: "category", value: c.category })),
  ];

  return NextResponse.json({ suggestions });
}
