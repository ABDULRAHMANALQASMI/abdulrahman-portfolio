import type { NextConfig } from "next";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] || "";
const projectPath =
  repository && !repository.toLowerCase().endsWith(".github.io")
    ? `/${repository}`
    : "";
// One source for both Next's bundles and public image/document URLs.
const basePath = (
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === "true" ? projectPath : "")
).replace(/\/$/, "");
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;
