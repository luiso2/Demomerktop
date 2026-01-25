export const baseURL =
  process.env.NODE_ENV == "development"
    ? "http://localhost:3001"
    : process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : process.env.VERCEL_ENV === "production"
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:8080"}`
    : `https://${process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL || "localhost:8080"}`;
