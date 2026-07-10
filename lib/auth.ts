import jwt from "jsonwebtoken";

export interface AdminToken {
  email: string;
  iat: number;
  exp: number;
}

const JWT_SECRET = process.env.JWT_SECRET;

console.log("[AUTH] JWT_SECRET configured:", !!JWT_SECRET);

export function generateToken(email: string): string {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is not set");
  }

  console.log("[AUTH] Generating JWT token for:", email);
  const token = jwt.sign({ email }, JWT_SECRET as string, { expiresIn: "7d" });
  console.log("[AUTH] JWT token generated successfully");
  return token;
}

export function verifyToken(token: string): AdminToken | null {
  if (!JWT_SECRET) {
    console.log("[AUTH] JWT_SECRET not configured, refusing to verify token");
    return null;
  }

  try {
    console.log("[AUTH] Verifying JWT token...");
    const decoded = jwt.verify(token, JWT_SECRET as string);
    console.log("[AUTH] JWT token verified successfully for:", (decoded as AdminToken).email);
    return decoded as AdminToken;
  } catch (error) {
    console.log("[AUTH] JWT verification failed:", (error as Error).message);
    return null;
  }
}

export function validateAdminCredentials(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error("Admin credentials not configured in environment variables");
  }

  return email.trim() === adminEmail.trim() && password.trim() === adminPassword.trim();
}
