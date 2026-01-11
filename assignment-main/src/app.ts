// backend/src/app.ts - UPDATED FOR SVELTEKIT INTEGRATION
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { mkdir } from "fs/promises";
import { existsSync } from "fs";
import { config } from "dotenv";

// Import middleware
import { authMiddleware } from "./middleware/auth";

// Import routes
import authRoutes from "./routes/auth";
import sendRoutes from "./routes/send";
import reportRoutes from "./routes/report";
import configRoutes from "./routes/config";
import dashboardRoutes from "./routes/dashboard";

// Load environment variables
config();

const app = new Hono();

// ============================================
// CORS Configuration for SvelteKit Frontend
// ============================================
app.use("*", cors({
  origin: (origin) => {
    // Allow SvelteKit dev server and production domains
    const allowedOrigins = [
      'http://localhost:5173',  // SvelteKit dev
      'http://localhost:4173',  // SvelteKit preview
      'http://localhost:3000',  // Backend (for same-origin)
    ];
    
    // In production, add your production domain
    if (process.env.FRONTEND_URL) {
      allowedOrigins.push(process.env.FRONTEND_URL);
    }
    
    return allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  },
  credentials: true,
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  exposeHeaders: ['Content-Length', 'Content-Type'],
  maxAge: 600,
}));

// Logging middleware
app.use("*", logger());

// ============================================
// Authentication Middleware
// ============================================
app.use("*", async (c, next) => {
  const path = c.req.path;

  // Public paths that don't require authentication
  const publicPaths = [
    "/auth/",
    "/health",
  ];

  // Skip auth for public paths
  if (publicPaths.some((p) => path.startsWith(p))) {
    return await next();
  }

  // Apply auth middleware for protected routes
  return await authMiddleware(c, next);
});

// ============================================
// Initialize Directories
// ============================================
async function initializeDirectories() {
  const dirs = ["./uploads", "./logs", "./data"];
  for (const dir of dirs) {
    if (!existsSync(dir)) {
      await mkdir(dir, { recursive: true });
    }
  }
}

// Initialize directories on startup
await initializeDirectories();

// ============================================
// API Routes (No static file serving!)
// ============================================
app.route("/auth", authRoutes);
app.route("/", sendRoutes);
app.route("/report", reportRoutes);
app.route("/config", configRoutes);
app.route("/dashboard", dashboardRoutes);

// ============================================
// Health Check
// ============================================
app.get("/health", (c) => {
  return c.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    version: "3.0.0-sveltekit",
    mode: "API Only (SvelteKit Frontend)",
  });
});

// ============================================
// User Info Endpoint
// ============================================
app.get("/user/info", async (c) => {
  try {
    const token = c.req.cookie("session_token");
    if (!token) {
      return c.json({ success: false, message: "Not authenticated" }, 401);
    }

    const { userDatabase } = await import("./services/userDatabase");
    const user = userDatabase.validateSession(token);
    if (!user) {
      return c.json({ success: false, message: "Session expired" }, 401);
    }

    return c.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    return c.json({ success: false, message: "Error fetching user info" }, 500);
  }
});

// ============================================
// 404 Handler - API Only
// ============================================
app.notFound((c) => {
  return c.json({ 
    success: false,
    message: "Endpoint not found",
    path: c.req.path 
  }, 404);
});

// ============================================
// Error Handler
// ============================================
app.onError((err, c) => {
  console.error("Application error:", err);

  // If it's an authentication error, return 401
  if (
    err.message.includes("Authentication") ||
    err.message.includes("Session")
  ) {
    return c.json({
      success: false,
      message: "Authentication required"
    }, 401);
  }

  return c.json(
    {
      success: false,
      message: "Internal Server Error",
      error: process.env.NODE_ENV === "development" ? err.message : undefined,
    },
    500
  );
});

// ============================================
// Display Configuration Status
// ============================================
console.log("\n📋 Configuration Status:");
if (process.env.SMTP_HOST) {
  console.log("✅ Global SMTP configuration found in environment variables");
  console.log(`   Host: ${process.env.SMTP_HOST}:${process.env.SMTP_PORT}`);
  console.log(`   User: ${process.env.SMTP_USER}`);
  console.log(`   From: ${process.env.FROM_EMAIL}`);
  console.log("   🔒 Note: Users can create their own SMTP configurations");
} else {
  console.log("⚠️  No global SMTP configuration found in .env file");
  console.log("   🔒 Users will need to configure their own SMTP settings");
}

console.log("\n🔐 Authentication Features:");
console.log("✅ User registration and login");
console.log("✅ Session-based authentication");
console.log("✅ User-specific SMTP configurations");
console.log("✅ Secure password hashing with Argon2");

console.log("\n🎨 Frontend Mode:");
console.log("✅ API-only backend (no static file serving)");
console.log("✅ CORS enabled for SvelteKit");
console.log("✅ All routes are API endpoints");

// Clean up expired sessions on startup
setTimeout(async () => {
  try {
    const { userDatabase } = await import("./services/userDatabase");
    userDatabase.cleanExpiredSessions();
    console.log("🧹 Cleaned expired sessions on startup");
  } catch (error) {
    console.error("Error cleaning expired sessions:", error);
  }
}, 1000);

export default app;