import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, haySesion, requiereSesion } from "@/lib/sesion";

export function middleware(req: NextRequest) {
  if (!requiereSesion(req.nextUrl.pathname) || haySesion(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  return NextResponse.redirect(new URL("/entrar", req.url));
}

export const config = { matcher: ["/((?!_next/static|_next/image|brand|diseno|favicon.ico|icon.svg).*)"] };
