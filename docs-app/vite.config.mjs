import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { assets, extensions, ember, hbs } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { docs } from 'kolay/vite';
import rehypeShiki from '@shikijs/rehype';

export default defineConfig({
  resolve: {
    /**
     * The docs show the addon source as it is, without a build of the addon.
     */
    alias: {
      'ember-styleguide': resolve(import.meta.dirname, '../src'),
    },
  },
  plugins: [
    hbs(),
    ember(),
    /**
     * Serves the public-assets of the addon, such as /ember-logo.png,
     * which the demos link.
     */
    assets(),
    docs({
      rehypePlugins: [
        [
          rehypeShiki,
          {
            themes: {
              light: 'github-light',
              dark: 'github-dark',
            },
            defaultColor: 'light-dark()',
          },
        ],
      ],
    }),
    babel({
      babelHelpers: 'inline',
      extensions,
    }),
  ],
  optimizeDeps: {
    exclude: ['kolay'],
    /**
     * remark-frontmatter uses a CommonJS dependency, which the dev server
     * can only load when it is pre-bundled. kolay itself is excluded.
     */
    include: ['kolay > remark-frontmatter'],
  },
});
