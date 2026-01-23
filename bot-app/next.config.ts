import type { NextConfig } from "next";
import { baseURL } from "./baseUrl";

const nextConfig: NextConfig = {
  output: 'standalone',
  assetPrefix: baseURL, // Ensures assets load correctly in ChatGPT iframe
};

export default nextConfig;
