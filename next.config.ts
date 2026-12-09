import type { NextConfig } from "next";

const duplicateSkillFiles = ["SKILL", "skill", "SKILL.md", "skill.md"];

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/skills", destination: "/", permanent: true },
      { source: "/skill", destination: "/", permanent: true },
      {
        source: "/skill/:source/:name.md",
        destination: "/skill/:source/:name",
        permanent: true,
      },
      ...duplicateSkillFiles.map((file) => ({
        source: `/skill/:source/:name/${file}`,
        destination: "/skill/:source/:name",
        permanent: true,
      })),
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
