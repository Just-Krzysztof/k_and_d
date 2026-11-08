import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [{
      source: "/:lang(pl|en)/generate/requirements",
      destination: "/:lang/generate",
      permanent: false,
    }];
  },
};

export default nextConfig;
