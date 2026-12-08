import type { NextConfig } from "next";

// BUNSHIN_EXPORT=1 builds a static export into `out/`, which the capture
// harness serves from disk. Production builds keep the normal server output.
const exporting = process.env.BUNSHIN_EXPORT === "1";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  ...(exporting ? { output: "export" as const } : {}),
  images: {
    unoptimized: exporting,
    remotePatterns: [
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "s3.us-west-2.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "www.notion.so", pathname: "/**" },
      { protocol: "https", hostname: "notion.so", pathname: "/**" },
      { protocol: "https", hostname: "file.notion.so", pathname: "/**" },
    ],
  },
  // Old rooms and game worlds land on the home page.
  ...(exporting
    ? {}
    : {
        async redirects() {
          return [
            ...["noir", "frontier", "night-city", "yotei", "bauhaus", "pop", "dada", "cubism"].map((slug) => ({
              source: `/${slug}`,
              destination: "/",
              permanent: false,
            })),
            // Flow moved in with the other lab pieces.
            { source: "/flow", destination: "/lab/flow", permanent: true },
            // teilbar became plainly.
            { source: "/lab/teilbar", destination: "/lab/plainly", permanent: true },
            { source: "/lab/teilbar/how", destination: "/lab/plainly/how", permanent: true },
            // Hutnacht became Hat Night.
            { source: "/lab/hutnacht", destination: "/lab/hat-night", permanent: true },
            { source: "/lab/hutnacht/how", destination: "/lab/hat-night/how", permanent: true },
            // Tous Côtés became Side by Side.
            { source: "/lab/tous-cotes", destination: "/lab/side-by-side", permanent: true },
            { source: "/lab/tous-cotes/how", destination: "/lab/side-by-side/how", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
