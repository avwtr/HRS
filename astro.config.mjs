import { defineConfig } from 'astro/config';

export default defineConfig({
  redirects: {
    '/research': '/research/thesis',
    '/events': '/#events',
    '/library': '/content',
    '/works': '/content',
  },
});
