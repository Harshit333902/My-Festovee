// middleware.ts

import { auth } from "@/auth";

export default auth();

export const config = {
  matcher: ["/admin/:path*", "/store/:path*", "/api/:path*"],
};
