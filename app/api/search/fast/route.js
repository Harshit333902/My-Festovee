// import prisma from "@/lib/prisma";
// import { NextResponse } from "next/server";
// import { createSearchIndex } from "@/lib/searchIndex";

// export async function GET(request) {
//   const { searchParams } = new URL(request.url);
//   const q = searchParams.get("q");

//   if (!q || q.length < 2) {
//     return NextResponse.json({ products: [] });
//   }

//   const products = await prisma.product.findMany({
//     include: {
//       rating: true,
//       store: {
//         select: { id: true, name: true, logo: true, username: true },
//       },
//     },
//   });

//   const fuse = createSearchIndex(products);
//   const results = fuse
//     .search(q)
//     .slice(0, 30)
//     .map((r) => r.item);

//   return NextResponse.json({ products: results });
// }


import prisma from "@/lib/prisma";
import Fuse from "fuse.js";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json({ products: [] });
  }

  // Fetch minimal data (FAST)
  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      price: true,
      images: true,
      category: true,
      rating: true,
    },
  });

  // Fuse config (tuned for ecommerce)
  const fuse = new Fuse(products, {
    keys: [
      { name: "name", weight: 0.6 },
      { name: "category", weight: 0.3 },
    ],
    threshold: 0.35, // lower = stricter
    minMatchCharLength: 2,
  });

  const results = fuse.search(q).map((r) => r.item);

  return NextResponse.json({ products: results });
}
