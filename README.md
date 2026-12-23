<h1 align="center">
  <a href="https://hirusha-adi.github.io/slop.css/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="demo/banner-dark.webp">
      <img src="demo/banner-light.webp" alt="slop.css" width="100%">
    </picture>
  </a>
</h1>

An intentionally overdesigned CSS component library. Familiar Bootstrap 5.3 class names, gradient buttons, glass cards, an unreasonable number of sparkles and an optional vanilla JavaScript runtime.

**[Live site](https://hirusha-adi.github.io/slop.css/) · [Component gallery](https://hirusha-adi.github.io/slop.css/docs/components/) · [Getting started](https://hirusha-adi.github.io/slop.css/docs/getting-started/introduction/) · [Examples](https://hirusha-adi.github.io/slop.css/examples/) · [Icons](https://hirusha-adi.github.io/slop.css/icons/)**

## Already using Bootstrap?

Change the URL of your Bootstrap 5.3 stylesheet to this one.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/hirusha-adi/slop.css@main/slop.css">
```

Keep your existing HTML, `data-bs-*` attributes, Bootstrap JavaScript and application overrides. Load just one copy of the styles and one JavaScript runtime. The CDN link tracks `main`. You can also self-host [slop.css](slop.css) or replace `main` with a commit ID for a pinned copy.

If the old link has an `integrity` attribute, that hash belongs to the Bootstrap file. Use a matching hash for your pinned Slop asset. See the [swap guide](https://hirusha-adi.github.io/slop.css/docs/getting-started/bootstrap/) and [MDN’s explanation of subresource integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity).

The [compatibility inventory](reference/README.md) targets [Bootstrap 5.3.9](https://getbootstrap.com/docs/5.3/). The build checks all 2,026 class names, 51 native element names and 449 CSS custom property names in that distribution. Shapes, spacing, animation and some component defaults intentionally differ. Test your own layouts, third-party plugins and CSS overrides. Older Bootstrap major versions and the v6 alpha use different conventions.

## Starting a new project?

Download [slop.css](slop.css) and [slop.js](slop.js) alongside your page. The CSS is self-contained. Include the script only if you want the interactive components.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slop starter</title>
  <link rel="stylesheet" href="slop.css">
  <script defer src="slop.js"></script>
</head>
<body class="container py-5">
  <div class="card">
    <div class="card-body">
      <h1 class="card-title">Launch checklist</h1>
      <button class="btn btn-primary" data-bs-toggle="collapse"
              data-bs-target="#notes" aria-controls="notes" aria-expanded="false">
        Show notes
      </button>
      <div id="notes" class="collapse mt-3">Add another gradient.</div>
    </div>
  </div>
</body>
</html>
```

The [JavaScript guide](https://hirusha-adi.github.io/slop.css/docs/getting-started/javascript/) covers the `Slop` API and events. Projects calling `bootstrap.Modal` or other Bootstrap constructors should keep their Bootstrap bundle.

## What’s included

- **24 component families** with working previews and copyable examples, plus forms, content styling, responsive grids, helpers, utilities and RTL layouts.
- **48 original icons** in [slop-icons.svg](slop-icons.svg). The [icon browser](https://hirusha-adi.github.io/slop.css/icons/) copies individual SVGs.
- **Color modes** that follow your system or `data-bs-theme="light"` and `data-bs-theme="dark"`. Override CSS variables after the bundle to customize the look.
- **Optional classless mode** for plain HTML. Use [slop-dropin.css](slop-dropin.css) by itself. See [the one-link example](https://hirusha-adi.github.io/slop.css/example.html) and [the drop-in guide](https://hirusha-adi.github.io/slop.css/docs/getting-started/drop-in/).

## Documentation and development

Open `index.html` locally or [visit the documentation](https://hirusha-adi.github.io/slop.css/docs/). The prebuilt site includes 108 guides and 40 examples. It uses the same Slop components it documents. Search with `Ctrl K`, `⌘ K` or `/`.

The build and static checks use Node.js with no package install. From the repository root, run

```sh
npm run build
npm test
```

Edit CSS modules and utility generators under `src/`, the standalone runtime in `slop.js` and documentation templates under `docs-src/`. Run `npm run build:css` to generate just the CSS and icon sprite, or rebuild the entire site before committing. Tests also check local links, IDs and component targets. The [site font](demo/plus-jakarta-sans-LICENSE.txt) and [generated illustrations](demo/artwork.md) are optional demo assets.

GitHub Pages serves the repository root on `main`. Commit the generated pages and assets alongside their sources so the next push publishes the updated site. The `.nojekyll` file lets Pages serve the static build directly.

### Browser tests

For the optional browser suite, install the development dependency with `npm ci`. Set `CHROME` to a Chromium executable or run `npx playwright-core install chromium` to install a matching browser.

```sh
npm run test:browser
```

To repeat the same component checks with Bootstrap’s runtime, set `BOOTSTRAP_JS` to a local copy of the official 5.3.9 `bootstrap.bundle.min.js` before running the suite. The tests load each runtime on a fresh page. Neither the documentation nor the distributed files import Bootstrap.

## License

Copyright © 2026 Hirusha Adikari. The slop.css library and documentation are available under the [MIT License](LICENSE). See the [license page](https://hirusha-adi.github.io/slop.css/docs/about/license/) for the full terms and the separate font license.
