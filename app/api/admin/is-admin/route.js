import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { authAdmin } from "@/lib/authAdmin";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email || !authAdmin(session.user.email)) {
      return NextResponse.json({ error: "Not authorized" }, { status: 401 });
    }

    return NextResponse.json({ authAdmin: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 },
    );
  }
}
