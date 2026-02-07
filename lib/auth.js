import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

/** Get logged-in user or null */
export async function getAuthUser() {
  const session = await getServerSession(authOptions);
  return session?.user ?? null;
}

/** Require logged-in user */
export async function requireUser() {
  const user = await getAuthUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
