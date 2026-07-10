import { NextResponse } from "next/server";

export async function GET() {
  const env = {
    MONGODB_URI: process.env.MONGODB_URI ? "✓ SET" : "✗ NOT SET",
    ADMIN_EMAIL: process.env.ADMIN_EMAIL ? `✓ SET: ${process.env.ADMIN_EMAIL}` : "✗ NOT SET",
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ? `✓ SET: ${process.env.ADMIN_PASSWORD}` : "✗ NOT SET",
    JWT_SECRET: process.env.JWT_SECRET ? "✓ SET" : "✗ NOT SET",
    NODE_ENV: process.env.NODE_ENV,
  };

  console.log("[DEBUG] Environment variables:");
  console.log(JSON.stringify(env, null, 2));

  return NextResponse.json(env);
}
