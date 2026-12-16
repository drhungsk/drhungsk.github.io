import { defineConfig } from 'astro/config';

// 暫時網址：GitHub 組織 drhungsk 的網站。買好瑋的網域後改這裡和 src/consts.ts、public/robots.txt，並加 public/CNAME。
export default defineConfig({
  site: 'https://drhungsk.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
