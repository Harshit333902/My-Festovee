import { getAuthUser } from "@/lib/auth";

export async function authAdmin() {
  const user = await getAuthUser();
  if (!user) return false;

  return process.env.ADMIN_EMAIL.split(",").includes(user.email);
}
