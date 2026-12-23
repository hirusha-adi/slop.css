// Both grids and the utility generator share one mobile-first scale.
export const breakpoints = { sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 };
export const containers = { sm: 540, md: 720, lg: 960, xl: 1140, xxl: 1320 };
export const spacing = ['0', '.25rem', '.5rem', '1rem', '1.5rem', '3rem'];
export const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

function tiers(build) {
  return [build(''), ...Object.entries(breakpoints).map(([key, pixels]) =>
    `@media (min-width:${pixels}px){\n${build('-' + key)}\n}`
  )].join('\n');
}

const names = Object.keys(breakpoints).map(key => `.sl-container-${key}`);
const layout = `
/* Flex rows and CSS Grid */
.sl-container,.sl-container-fluid,${names.join(',')}{
  width:100%;
  padding-inline:calc(var(--sl-gutter-x,1.5rem) / 2);
  margin-inline:auto;
}
.sl-row{
  --sl-gutter-x:1.5rem;
  --sl-gutter-y:0px;
  display:flex;
  flex-wrap:wrap;
  margin-inline:calc(var(--sl-gutter-x) / -2);
  margin-block-start:calc(-1 * var(--sl-gutter-y));
}
.sl-row > *{
  flex:0 0 auto;
  width:100%;
  min-width:0;
  max-width:100%;
  padding-inline:calc(var(--sl-gutter-x) / 2);
  margin-block-start:var(--sl-gutter-y);
}
.sl-grid{
  display:grid;
  grid-template-columns:repeat(var(--sl-columns,12),minmax(0,1fr));
  grid-template-rows:repeat(var(--sl-rows,1),minmax(0,auto));
  gap:var(--sl-gap,1.5rem);
}
.sl-grid > *{min-width:0}
`;

function grid(tier) {
  const rules = [];
  if (tier) {
    const key = tier.slice(1);
    const enabled = names.slice(0, Object.keys(breakpoints).indexOf(key) + 1);
    rules.push(`.sl-container,${enabled.join(',')}{max-width:${containers[key]}px}`);
  }
  const row = `.sl-row-cols${tier}`;
  const col = `.sl-col${tier}`;
  rules.push(
    `${col}{flex:1 0 0%;width:auto}`,
    `${row}-auto>*{flex:0 0 auto;width:auto}`,
  );
  for (let count = 1; count <= 6; count++) {
    rules.push(`${row}-${count}>*{flex:0 0 auto;width:calc(100% / ${count})}`);
  }
  rules.push(`${col}-auto{flex:0 0 auto;width:auto}`);
  for (let i = 1; i <= 12; i++) {
    const width = +(i * 100 / 12).toFixed(8);
    rules.push(
      `${col}-${i}{flex:0 0 auto;width:${width}%}`,
      `.sl-g-col${tier}-${i}{grid-column-end:span ${i}}`,
      `.sl-offset${tier}-${i - 1}{margin-inline-start:calc(100% * ${i - 1} / 12)}`
    );
  }
  // Span and start are independent at every breakpoint.
  for (let i = 1; i <= 12; i++) {
    rules.push(`.sl-g-start${tier}-${i}{grid-column-start:${i}}`);
  }
  rules.push(`.sl-g-start${tier}-auto{grid-column-start:auto}`);
  spacing.forEach((space, i) => {
    rules.push(`.sl-g${tier}-${i}{--sl-gutter-x:${space};--sl-gutter-y:${space}}`);
  });
  for (const axis of ['x', 'y']) {
    spacing.forEach((space, i) => {
      rules.push(`.sl-g${axis}${tier}-${i}{--sl-gutter-${axis}:${space}}`);
    });
  }
  return rules.join('\n');
}

const helpers = `
/* Composition helpers */
.sl-clearfix::after{display:block;clear:both;content:""}
.sl-hstack,.sl-vstack{display:flex;min-width:0}
.sl-hstack{align-items:center}
.sl-vstack{flex-direction:column;flex:1 1 auto;align-self:stretch}
.sl-vr{display:inline-block;align-self:stretch;min-height:1em;width:1px;background:currentColor;opacity:.24}
.sl-text-truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sl-stretched-link::after{content:"";position:absolute;inset:0;z-index:1}
.sl-visually-hidden,.sl-visually-hidden-focusable:not(:focus-within){
  position:absolute!important;
  inline-size:1px!important;
  block-size:1px!important;
  margin:-1px!important;
  padding:0!important;
  border:0!important;
  clip-path:inset(50%)!important;
  overflow:hidden!important;
  white-space:nowrap!important;
}
.sl-ratio{position:relative;width:100%;aspect-ratio:var(--sl-ratio,1)}
.sl-ratio>*{position:absolute;inset:0;width:100%;height:100%}
.sl-ratio-1x1{--sl-ratio:1}
.sl-ratio-4x3{--sl-ratio:4/3}
.sl-ratio-16x9{--sl-ratio:16/9}
.sl-ratio-21x9{--sl-ratio:21/9}
.sl-fixed-top,.sl-fixed-bottom{position:fixed;inset-inline:0;z-index:1030}
.sl-fixed-top{top:0}
.sl-fixed-bottom{bottom:0}
${tiers(tier => `.sl-sticky${tier}-top{position:sticky;top:0;z-index:1020}
.sl-sticky${tier}-bottom{position:sticky;bottom:0;z-index:1020}`)}
.sl-focus-ring:focus{
  outline:2px solid var(--sl-ring,var(--sl-primary));
  outline-offset:2px;
  box-shadow:0 0 0 .38rem color-mix(in srgb,var(--sl-ring,var(--sl-primary)) 22%,transparent);
}
.sl-icon-link{display:inline-flex;gap:.4em;align-items:center;text-underline-offset:.25em}
.sl-icon-link>:is(svg,img,.sl-icon){flex:none;width:1em;height:1em;transition:transform .2s}
.sl-icon-link-hover:is(:hover,:focus-visible)>:is(svg,img,.sl-icon){transform:translateX(.2em) rotate(-8deg)}
.sl-icon-link-hover:dir(rtl):is(:hover,:focus-visible)>:is(svg,img,.sl-icon){transform:translateX(-.2em) rotate(8deg)}
`;

export default [layout, tiers(grid), helpers].join('\n');
