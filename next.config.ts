import type { NextConfig } from 'next';
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isProjectPage = Boolean(repository && !repository.endsWith('.github.io'));
const basePath = process.env.GITHUB_ACTIONS === 'true' && isProjectPage ? `/${repository}` : '';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};
export default config;
