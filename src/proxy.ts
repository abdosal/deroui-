import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/images/source-originals/")) {
    return new NextResponse(null, {
      status: 404,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/images/source-originals/:path*",
    "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
  ],
};
