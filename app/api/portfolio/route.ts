import { NextResponse, NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Portfolio from "@/lib/models/portfolio";
import { defaultPortfolioContent, type PortfolioContent } from "@/lib/portfolio-content";
import { checkAuthentication, unauthorizedResponse } from "@/lib/auth-middleware";

let initialized = false;

// Startup diagnostics
function logStartupInfo() {
  if (initialized) return;
  initialized = true;

  console.log("\n");
  console.log("=== PORTFOLIO API STARTUP DIAGNOSTICS ===");
  console.log("[STARTUP] MongoDB URI configured:", !!process.env.MONGODB_URI);
  console.log("[STARTUP] ADMIN_EMAIL configured:", !!process.env.ADMIN_EMAIL);
  console.log("[STARTUP] ADMIN_PASSWORD configured:", !!process.env.ADMIN_PASSWORD);
  console.log("[STARTUP] JWT_SECRET configured:", !!process.env.JWT_SECRET);
  console.log("[STARTUP] NODE_ENV:", process.env.NODE_ENV);
  console.log("========================================\n");
}

// Seed initial portfolio data if none exists
async function seedPortfolioIfNeeded() {
  try {
    await connectToDatabase();
    const existingPortfolio = await Portfolio.findOne({});

    if (!existingPortfolio) {
      console.log("[PORTFOLIO] Creating initial portfolio document...");
      await Portfolio.create(defaultPortfolioContent);
      console.log("[PORTFOLIO] Portfolio seeded successfully");
    }
  } catch (error) {
    console.error("[PORTFOLIO] Error seeding portfolio:", error);
  }
}

export async function GET() {
  try {
    logStartupInfo();

    await connectToDatabase();
    await seedPortfolioIfNeeded();

    const portfolio = await Portfolio.findOne({});

    if (!portfolio) {
      return NextResponse.json(defaultPortfolioContent);
    }

    // Convert to plain object and remove MongoDB internal fields if needed
    const portfolioData = portfolio.toObject();
    return NextResponse.json(portfolioData as PortfolioContent);
  } catch (error) {
    console.error("Portfolio fetch error:", error);
    return NextResponse.json(defaultPortfolioContent);
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("[PORTFOLIO] Save request received");

    // Check authentication
    const admin = checkAuthentication(request);
    if (!admin) {
      console.log("[PORTFOLIO] Unauthorized save attempt");
      return unauthorizedResponse();
    }

    console.log("[PORTFOLIO] Authenticated admin:", admin);

    await connectToDatabase();
    const body = (await request.json()) as PortfolioContent;

    console.log("[PORTFOLIO] Updating portfolio document...");

    // Find and update the existing portfolio, or create if none exists
    const updatedPortfolio = await Portfolio.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
    });

    console.log("[PORTFOLIO] Portfolio saved successfully");

    return NextResponse.json({ success: true, message: "Portfolio updated successfully", data: updatedPortfolio });
  } catch (error) {
    console.error("[PORTFOLIO] Save error:", error);
    return NextResponse.json({ error: "Failed to save portfolio" }, { status: 500 });
  }
}
