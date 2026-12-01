const repository = process.env.GITHUB_REPOSITORY;
const isUserSite = repository?.endsWith(".github.io");
const basePath =
  process.env.GITHUB_ACTIONS === "true" && repository && !isUserSite
    ? `/${repository.split("/")[1]}`
    : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
