import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    console.log("[VERIFY] Token verification attempt");

    const token = request.cookies.get("adminToken")?.value;
    if (!token) {
      console.log("[VERIFY] No token found");
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    console.log("[VERIFY] Verifying token...");
    const decoded = verifyToken(token);
    if (!decoded) {
      console.log("[VERIFY] Token verification failed");
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    console.log("[VERIFY] Token verified successfully for:", decoded.email);
    return NextResponse.json({ authenticated: true, email: decoded.email });
  } catch (error) {
    console.error("[VERIFY] Token verification error:", error);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
