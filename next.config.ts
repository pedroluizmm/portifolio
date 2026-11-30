import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // Prefixo para hospedagem em subpasta (GitHub Pages). Vazio por padrão.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  agentRules: false,
};

export default config;
