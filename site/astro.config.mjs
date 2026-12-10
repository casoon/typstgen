// @ts-check
import casoonPages from '@casoon/pages-theme';
import { defineConfig } from 'astro/config';

// Project page: https://casoon.github.io/typstgen/ — `base` is the GitHub Pages path.
export default defineConfig({
  site: 'https://casoon.github.io/typstgen',
  base: '/typstgen/',
  integrations: [
    casoonPages({
      name: 'typstgen',
      casoon: { path: '/tool-engineering/', label: 'Tool Engineering' },
      description:
        'Compiles existing .typ files to PDF with an embedded Typst engine: no typst binary, template paths from config. CLI, MCP server, Rust library and Wasm.',
      tagline: 'Typst to PDF with an embedded engine',
      repo: 'casoon/typstgen',
      license: 'MIT',
      branch: 'master',
      packages: [
        { label: 'crates.io', href: 'https://crates.io/crates/typstgen' },
        { label: 'docs.rs', href: 'https://docs.rs/typstgen' },
      ],
      docsGroups: {
        'getting-started': 'Getting started',
        tutorial: 'Tutorial',
        'tutorial-de': 'Tutorial (Deutsch)',
        guides: 'Guides',
        reference: 'Reference',
      },
      mdxComponents: './src/mdx-components.ts',
    }),
  ],
});
