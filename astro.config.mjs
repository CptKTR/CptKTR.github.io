// @ts-check
import { defineConfig } from 'astro/config';

// One page: the edition. Built static, deployed to GitHub Pages by the workflow.
export default defineConfig({
  site: 'https://CptKTR.github.io',
  output: 'static',
  vite: {
    build: {
      // Do not minify CSS: Lightning CSS folds `animation-timeline: view()` into the `animation`
      // shorthand, which browsers reject — that silently kills every scroll-driven animation.
      cssMinify: false,
    },
  },
});
