import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://calvingit.github.io/formal-verification-course',
  base: '/formal-verification-course',
});
