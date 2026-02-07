import StoreLayout from "@/components/store/StoreLayout";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Festovee. - Store Dashboard",
  description: "Festovee. - Store Dashboard",
};

export default async function RootStoreLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/");
  }

  return <StoreLayout>{children}</StoreLayout>;
}
