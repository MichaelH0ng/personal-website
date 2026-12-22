import type { NextConfig } from "next";
import { content } from "./config/content";

const nextConfig: NextConfig = {
  async redirects() {
    // The resume used to live here; keep links people already have working.
    return [{ source: "/MichaelHong_Resume.pdf", destination: content.resume, permanent: false }];
  },
};

export default nextConfig;
