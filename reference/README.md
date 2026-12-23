# Coverage reference

The baseline is Bootstrap 5.3.9, the stable 5.3 release used for this inventory.

- [properties.txt](properties.txt) lists all 449 CSS custom property names declared in the stable Bootstrap distribution. Slop sets global values or uses component-level overrides with fallbacks.
- [elements.txt](elements.txt) lists native element selectors in that stylesheet.
- [topics.json](topics.json) lists 106 [documentation pages](https://getbootstrap.com/docs/5.3/getting-started/introduction/) and 40 [local examples](https://getbootstrap.com/docs/5.3/examples/). The external starters in separate repositories are outside the local example list.
- [classes.txt](classes.txt) lists the 2,026 distinct class identifiers in the [compiled CSS selectors](https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.css), including state selectors, nested hooks, responsive tiers and print utilities. The list excludes comments, URLs and declarations.

These files supply names for comparison. Slop uses its own implementations, markup conventions and JavaScript. The CSS and site have no Bootstrap runtime dependency.
