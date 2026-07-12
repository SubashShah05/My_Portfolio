#!/usr/bin/env node

/**
 * Admin Credentials Setup Script
 * 
 * This script helps you generate a bcryptjs hash for your admin password
 * and creates the .env.local file for your portfolio.
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const bcryptjs = require("bcryptjs");
const readline = require("readline");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

async function generatePasswordHash(password) {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
}

async function main() {
  console.log("========================================");
  console.log("Admin Credentials Setup Script");
  console.log("========================================\n");

  try {
    // Get admin email
    const email = await question("Enter admin email (e.g., admin@example.com): ");
    if (!email || !email.includes("@")) {
      console.error("Invalid email address");
      process.exit(1);
    }

    // Get admin password
    const password = await question("Enter admin password (min 8 characters): ");
    if (!password || password.length < 8) {
      console.error("Password must be at least 8 characters long");
      process.exit(1);
    }

    // Get JWT secret
    const jwtSecret = await question(
      'Enter JWT secret (or press Enter to auto-generate): '
    );
    const finalJwtSecret = jwtSecret || crypto.randomBytes(32).toString("hex");

    // Generate password hash
    console.log("\nGenerating password hash...");
    const passwordHash = await generatePasswordHash(password);

    // Create .env.local content
    const envContent = `# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio_db?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=${finalJwtSecret}

# Admin Credentials
ADMIN_EMAIL=${email}
ADMIN_PASSWORD=${password}
ADMIN_PASSWORD_HASH=${passwordHash}

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
`;

    // Write to .env.local
    const envPath = path.join(__dirname, "..", ".env.local");
    fs.writeFileSync(envPath, envContent, "utf8");

    console.log("\n========================================");
    console.log("✓ Setup Complete!");
    console.log("========================================\n");
    console.log("Environment file created: .env.local");
    console.log("\nNext steps:");
    console.log("1. Update MONGODB_URI in .env.local if you want to use MongoDB");
    console.log("   (leave it as-is to use local JSON storage)");
    console.log("2. Run: npm run dev");
    console.log("3. Visit: http://localhost:3000/admin");
    console.log(`4. Login with: ${email}`);
    console.log("5. Once logged in, you can click 'Edit' to modify your portfolio");
    console.log("6. Click 'Save' to persist changes");
    console.log("\n========================================\n");

    rl.close();
  } catch (error) {
    console.error("Error:", error.message);
    rl.close();
    process.exit(1);
  }
}

main();
