import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "flags.restcountries.com", pathname: "/v5/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/", destination: "/countries", permanent: false },
      // Endereço da versão anterior: mantém funcionando os links já compartilhados.
      { source: "/country/:code", destination: "/countries/:code", permanent: true },
    ];
  },
};

export default nextConfig;
