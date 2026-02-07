import { getAuthUser } from "@/lib/auth";

export async function authAdmin() {
  const user = await getAuthUser();
  if (!user?.email) return false;

  return process.env.ADMIN_EMAIL.split(",")
    .map((e) => e.trim())
    .includes(user.email);
}
