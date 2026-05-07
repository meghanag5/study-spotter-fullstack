import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: any) {
  const token = await getToken({ req });

  const isLoggedIn = !!token;
  const { pathname } = req.nextUrl;

  const protectedRoutes = ["/create-item", "/update-item", "/delete-item"];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (!isLoggedIn && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/create-item/:path*", "/update-item/:path*", "/delete-item/:path*"],
};