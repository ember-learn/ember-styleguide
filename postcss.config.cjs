'use strict';

const postcssImport = require('postcss-import');
const postcssPresetEnv = require('postcss-preset-env');
const postcssUrl = require('postcss-url');

module.exports = (ctx) => {
  const plugins = [postcssImport()];

  /**
   * Only postcss-cli, which builds dist/styles.css, passes ctx.file.
   * postcss-url copies the fonts and images of url() next to
   * dist/styles.css. Vite resolves the relative url()s itself.
   */
  if (ctx.file) {
    plugins.push(
      postcssUrl({ url: 'copy', assetsPath: 'assets', useHash: false }),
    );
  }

  plugins.push(
    postcssPresetEnv({
      stage: 3,
      features: { 'nesting-rules': true },
    }),
  );

  return { plugins };
};
