import { NextResponse, type NextRequest } from "next/server";
import { DASHBOARD_PATH, LOGIN_PATH, SESSION_COOKIE } from "@/lib/auth/config";
import { verifySessionToken } from "@/lib/auth/token";

/**
 * Protege a área administrativa. As páginas e a API também validam a sessão;
 * o proxy é a primeira barreira e aplica cabeçalhos de noindex e no-store.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  let response: NextResponse;

  if (pathname.startsWith("/api/metricas")) {
    response = session
      ? NextResponse.next()
      : NextResponse.json({ status: "unauthorized", message: "Sessão inválida ou expirada." }, { status: 401 });
  } else if (pathname === LOGIN_PATH) {
    response = session
      ? NextResponse.redirect(new URL(DASHBOARD_PATH, request.url))
      : NextResponse.next();
  } else {
    response = session
      ? NextResponse.next()
      : NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  return response;
}

export const config = {
  matcher: ["/metricas", "/metricas/:path*", "/api/metricas", "/api/metricas/:path*"],
};
