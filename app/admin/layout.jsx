import AdminLayout from "@/components/admin/AdminLayout";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Festovee. - Admin",
  description: "Festovee. - Admin",
};

export default async function RootAdminLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/");
  }

  const adminEmails = process.env.ADMIN_EMAIL.split(",");
  const isAdmin = adminEmails.includes(session.user.email);

  if (!isAdmin) {
    redirect("/");
  }

  return <AdminLayout>{children}</AdminLayout>;
}
