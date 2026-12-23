# slop.css — Drop-in mode

Give ordinary HTML the full AI startup treatment. Expect purple gradients, glowing buttons, frosted glass, unnecessary sparkles and a suspicious number of pills.

## Drop it in

Save [slop-dropin.css](slop-dropin.css) next to your HTML file. Put this line at the end of `<head>`, after your other stylesheets.

```html
<link rel="stylesheet" href="slop-dropin.css">
```

That’s the whole install. No classes, build step, JavaScript, external fonts or network requests beyond the stylesheet. If you keep CSS in a separate directory, adjust `href` to match.

Open [example.html](example.html) for a page styled by just that link. Open [index.html](index.html) for the interactive playground. Flip **Slop mode** to compare the controls with and without the stylesheet. The artwork, custom font and JavaScript in `demo/` belong only to the playground.

## What changes

- Headings get oversized gradient type. A sparkle follows every `h1`.
- Navigation, articles, sections, sidebars, dialogs and popovers get translucent backgrounds and soft shadows.
- Buttons get gradient fills and a shine on hover. Plain text buttons get a bonus sparkle.
- Forms, progress bars, tables, quotes, code, details, badges and alerts get matching styles.

SlopUI targets native HTML, several ARIA roles and common existing classes such as `.card`, `.btn`, `.navbar`, `.panel` and `.badge`. It changes spacing and sizing as well as colors. Check your layouts after linking it. Inline styles and more specific selectors can still win. Styles inside iframes and shadow roots are separate.

## Turn the slop down

The default theme follows the system. Set `data-slop-theme="light"` or `data-slop-theme="dark"` on `<html>` to choose one. Motion respects the system’s reduced-motion preference.

For more control, override the custom properties defined at the top of `slop-dropin.css` in a later stylesheet.

```css
:root {
  --slop-radius: 1rem;
  --slop-sparkles: none;
  --slop-cta: linear-gradient(115deg, #4338ca, #a21caf);
}
```

Use a modern browser with support for `light-dark()`, `color-mix()` and `:has()`. To undo everything, remove the link.
