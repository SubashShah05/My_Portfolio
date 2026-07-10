import { NextResponse, NextRequest } from "next/server";
import { generateToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    console.log("[AUTH] Login attempt received");
    console.log("[AUTH] Received email:", email);
    console.log("[AUTH] Received password:", password ? "***" : "empty");

    if (!email || !password) {
      console.log("[AUTH] Missing email or password");
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // Load admin credentials from environment
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    console.log("[AUTH] Environment check:");
    console.log("[AUTH] ADMIN_EMAIL configured:", !!adminEmail);
    console.log("[AUTH] ADMIN_PASSWORD configured:", !!adminPassword);
    console.log("[AUTH] Admin email value:", adminEmail || "NOT SET");

    if (!adminEmail || !adminPassword) {
      console.error("[AUTH] Admin credentials not configured in .env.local");
      return NextResponse.json({ error: "Admin credentials not configured" }, { status: 500 });
    }

    // Trim whitespace and compare
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedAdminEmail = adminEmail.trim();
    const trimmedAdminPassword = adminPassword.trim();

    console.log("[AUTH] Comparison:");
    console.log("[AUTH] Email match:", trimmedEmail === trimmedAdminEmail);
    console.log("[AUTH] Password match:", trimmedPassword === trimmedAdminPassword);

    if (trimmedEmail !== trimmedAdminEmail) {
      console.log("[AUTH] Email mismatch");
      console.log("[AUTH] Expected:", trimmedAdminEmail);
      console.log("[AUTH] Got:", trimmedEmail);
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    if (trimmedPassword !== trimmedAdminPassword) {
      console.log("[AUTH] Password mismatch");
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    console.log("[AUTH] Authentication successful");

    // Generate JWT token
    const token = generateToken(trimmedEmail);
    console.log("[AUTH] JWT token generated");

    // Return token in response
    const response = NextResponse.json({ success: true, token });

    // Also set it as an httpOnly cookie for convenience
    response.cookies.set("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    console.log("[AUTH] Cookie set and response sent");
    return response;
  } catch (error) {
    console.error("[AUTH] Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
