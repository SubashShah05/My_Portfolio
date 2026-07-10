import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function checkAuthentication(request: NextRequest): string | null {
  const token = request.cookies.get("adminToken")?.value;

  if (!token) {
    console.log("[MIDDLEWARE] No token provided");
    return null;
  }

  console.log("[MIDDLEWARE] Verifying token from request");
  const decoded = verifyToken(token);
  if (!decoded) {
    console.log("[MIDDLEWARE] Token verification failed");
    return null;
  }

  console.log("[MIDDLEWARE] Token verified, email:", decoded.email);
  return decoded.email;
}

export function unauthorizedResponse() {
  console.log("[MIDDLEWARE] Returning 401 Unauthorized");
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
