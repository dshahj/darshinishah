import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { UNLOCK_COOKIE, UNLOCK_TOKEN } from "@/lib/unlock";

/* Password gate for the whole site. Any request without a valid unlock cookie
   is redirected to /unlock; the cookie is set once (see src/app/unlock/page.tsx),
   after which the entire site is visible.
   (Next 16 renamed `middleware` → `proxy`; same behaviour, nodejs runtime.) */
export function proxy(request: NextRequest) {
  const unlocked = request.cookies.get(UNLOCK_COOKIE)?.value === UNLOCK_TOKEN;
  if (unlocked) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/unlock";
  url.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

// Match every route except the unlock page itself and Next's internals/assets
// (which the unlock page needs to render before anyone has authenticated).
export const config = {
  matcher: "/((?!_next|unlock|favicon.ico).*)",
};
