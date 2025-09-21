#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

console.log("🚀 MockBuddy Setup Script");
console.log("=========================\n");

// Check if .env.local exists
const envPath = path.join(process.cwd(), ".env.local");
if (!fs.existsSync(envPath)) {
  console.log("❌ .env.local file not found!");
  console.log("📝 Please create .env.local with the following variables:");
  console.log(`
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here

# Firebase Admin Configuration
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_CLIENT_EMAIL=your_service_account_email@your_project_id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nyour_private_key_here\\n-----END PRIVATE KEY-----"

# VAPI Configuration
VAPI_TOKEN=your_vapi_token_here
NEXT_PUBLIC_VAPI_TOKEN=your_vapi_public_token_here

# Google Gemini AI Configuration
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here

# Next.js Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
  `);
  process.exit(1);
}

console.log("✅ .env.local file found");

// Check if node_modules exists
const nodeModulesPath = path.join(process.cwd(), "node_modules");
if (!fs.existsSync(nodeModulesPath)) {
  console.log("📦 Installing dependencies...");
  const { execSync } = require("child_process");
  try {
    execSync("npm install", { stdio: "inherit" });
    console.log("✅ Dependencies installed successfully");
  } catch (error) {
    console.log("❌ Failed to install dependencies");
    console.log("Please run: npm install");
    process.exit(1);
  }
} else {
  console.log("✅ Dependencies already installed");
}

// Check package.json scripts
const packagePath = path.join(process.cwd(), "package.json");
if (fs.existsSync(packagePath)) {
  const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
  console.log("✅ package.json found");

  console.log("\n📋 Available scripts:");
  Object.keys(packageJson.scripts || {}).forEach((script) => {
    console.log(`  npm run ${script}`);
  });
}

console.log("\n🎯 Next steps:");
console.log("1. Update .env.local with your actual API keys");
console.log("2. Run: npm run dev");
console.log("3. Open: http://localhost:3000");
console.log("4. (Optional) Run: node scripts/create-indexes.js");

console.log("\n🔧 Troubleshooting:");
console.log("- If you see auth errors, check Firebase configuration");
console.log("- If VAPI doesn't work, verify VAPI_TOKEN in .env.local");
console.log("- If AI generation fails, check GOOGLE_GENERATIVE_AI_API_KEY");

console.log("\n✨ MockBuddy setup completed successfully!");
