import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

// Required for Neon in Node environments
neonConfig.webSocketConstructor = ws;

// Allow fetch-based querying (Edge + Serverless safe)
neonConfig.poolQueryViaFetch = true;

const connectionString = process.env.DATABASE_URL;

// Global cache (important for dev + hot reload)
const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter: new PrismaNeon({ connectionString }),
    log: ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
