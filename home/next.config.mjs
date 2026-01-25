// Dynamic baseURL configuration
const baseURL =
  process.env.NODE_ENV == "development"
    ? "http://localhost:3000"
    : process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : process.env.VERCEL_ENV === "production"
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"}`
    : `https://${process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL || "localhost:3000"}`;
import nextMDX from '@next/mdx'
import { recmaPlugins } from './mdx/recma.mjs'
import { rehypePlugins } from './mdx/rehype.mjs'
import { remarkPlugins } from './mdx/remark.mjs'

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins,
    rehypePlugins,
    recmaPlugins,
  },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  trailingSlash: false,
  experimental: {
    serverComponentsExternalPackages: ["mcp-handler"],
  },
  // Critical for ChatGPT iframe: ensure /_next assets load from app origin
  // Only use assetPrefix in production to avoid issues in development
  assetPrefix: process.env.NODE_ENV === 'production' ? baseURL : undefined,
  webpack: (config, { isServer }) => {
    // Ignorer le dossier registry-files lors du build
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/node_modules', '**/public/registry-files'],
    }
    return config
  },
  // Add custom headers for proper CORS and asset loading
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,POST,PUT,DELETE,OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "*",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "cross-origin",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default withMDX(nextConfig);
