# ember-styleguide

[![This project uses GitHub Actions for continuous integration.](https://github.com/ember-learn/ember-styleguide/workflows/CI/badge.svg)](https://github.com/ember-learn/ember-styleguide/actions?query=workflow%3ACI)
[![This project uses Percy.io for visual regression testing.](https://percy.io/static/images/percy-badge.svg)](https://percy.io/Ember/ember-styleguide)
[![Latest NPM release](https://img.shields.io/npm/v/ember-styleguide.svg)](https://www.npmjs.com/package/ember-styleguide.svg)


This addon is intended to provide basic components for easier style coordination among the Ember family of websites, although the original intent is to support the emberjs.com website. We are committed to the goal of meeting WCAG 2.0 AA conformance standards.

## Compatibility

* Ember.js v4.12 or above
* Node.js v24 or above

<details>
<summary>Ember.js 3.28 to 4.11</summary>

Apps on Ember.js 3.28 to 4.11 must use `ember-styleguide@11`:

```bash
pnpm add ember-styleguide@11
```

Ember.js deprecates `inject` from `@ember/service`. If your app or its other addons still use `inject`, add [`babel-plugin-undeprecate-inject-from-at-ember-service`](https://github.com/NullVoxPopuli/undeprecate-inject-from-at-ember-service). It rewrites `inject` to `service` at build time.

</details>

## Installation

```bash
pnpm add ember-styleguide
```

## Usage

### CSS

Import the addon's styles in your app's CSS (e.g., `app/styles/app.css`):

```css
@import 'ember-styleguide/styles.css';
```

### Components

The addon provides components like `<EsHeader>`, `<EsFooter>`, `<EsCard>`, `<EsNote>`, etc. See the demo app for usage examples.

## Upgrading from ember-styleguide 11

Version 12 is a v2 addon.

The addon still serves its files at the version 11 URLs: `/fonts/*`, `/images/*`, `/ember-logo.png`, and `/emberconf.jpg`. Apps on `@embroider/vite` get these URLs only if `vite.config.mjs` uses the `assets()` plugin from `@embroider/vite`. The styles and components do not need these URLs. In new code, import the file from `ember-styleguide/assets/*`, for example `ember-styleguide/assets/ember-logo.png`.

These features of version 11 are gone:

* The PostCSS setup. The addon no longer sets `postcssOptions` for your app. If your own CSS uses `postcss-import` or `postcss-preset-env` (for example, for nesting), add them to your app's PostCSS config.
* The font preload. The addon no longer adds a `<link rel="preload">` for `Inter-roman.var.woff2` to `index.html`. To keep the preload, add the link to your app. The font is at `ember-styleguide/assets/fonts/Inter-roman.var.woff2`.

## Contributing

See the [Contributing](CONTRIBUTING.md) guide for details.

## License

This project is licensed under the [MIT License](LICENSE.md).
