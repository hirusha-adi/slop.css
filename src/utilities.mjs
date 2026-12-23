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

const names = Object.keys(breakpoints).map(key => `.container-${key}`);
const layout = `
/* Flex rows and CSS Grid */
.container,.container-fluid,${names.join(',')}{
  width:100%;
  padding-inline:calc(var(--bs-gutter-x,1.5rem) / 2);
  margin-inline:auto;
}
.row{
  --bs-gutter-x:1.5rem;
  --bs-gutter-y:0px;
  display:flex;
  flex-wrap:wrap;
  margin-inline:calc(var(--bs-gutter-x) / -2);
  margin-block-start:calc(-1 * var(--bs-gutter-y));
}
.row > *{
  flex:0 0 auto;
  width:100%;
  min-width:0;
  max-width:100%;
  padding-inline:calc(var(--bs-gutter-x) / 2);
  margin-block-start:var(--bs-gutter-y);
}
.grid{
  display:grid;
  grid-template-columns:repeat(var(--bs-columns,12),minmax(0,1fr));
  grid-template-rows:repeat(var(--bs-rows,1),minmax(0,auto));
  gap:var(--bs-gap,1.5rem);
}
.grid > *{min-width:0}
`;

function grid(tier) {
  const rules = [];
  if (tier) {
    const key = tier.slice(1);
    const enabled = names.slice(0, Object.keys(breakpoints).indexOf(key) + 1);
    rules.push(`.container,${enabled.join(',')}{max-width:${containers[key]}px}`);
  }
  const row = `.row-cols${tier}`;
  const col = `.col${tier}`;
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
      `.g-col${tier}-${i}{grid-column-end:span ${i}}`,
      `.offset${tier}-${i - 1}{margin-inline-start:calc(100% * ${i - 1} / 12)}`
    );
  }
  // Span and start are independent at every breakpoint.
  for (let i = 1; i <= 12; i++) {
    rules.push(`.g-start${tier}-${i}{grid-column-start:${i}}`);
  }
  rules.push(`.g-start${tier}-auto{grid-column-start:auto}`);
  spacing.forEach((space, i) => {
    rules.push(`.g${tier}-${i}{--bs-gutter-x:${space};--bs-gutter-y:${space}}`);
  });
  for (const axis of ['x', 'y']) {
    spacing.forEach((space, i) => {
      rules.push(`.g${axis}${tier}-${i}{--bs-gutter-${axis}:${space}}`);
    });
  }
  return rules.join('\n');
}

const helpers = `
/* Composition helpers */
.clearfix::after{display:block;clear:both;content:""}
.hstack,.vstack{display:flex;min-width:0}
.hstack{align-items:center}
.vstack{flex-direction:column;flex:1 1 auto;align-self:stretch}
.vr{display:inline-block;align-self:stretch;min-height:1em;width:1px;background:currentColor;opacity:.24}
.text-truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.stretched-link::after{content:"";position:absolute;inset:0;z-index:1}
.visually-hidden,.visually-hidden-focusable:not(:focus-within){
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
.ratio{position:relative;width:100%;--bs-aspect-ratio:100%}
.ratio::before{content:"";display:block;padding-block-start:var(--bs-aspect-ratio)}
.ratio>*{position:absolute;inset:0;width:100%;height:100%}
.ratio-1x1{--bs-aspect-ratio:100%}
.ratio-4x3{--bs-aspect-ratio:75%}
.ratio-16x9{--bs-aspect-ratio:56.25%}
.ratio-21x9{--bs-aspect-ratio:calc(900% / 21)}
.fixed-top,.fixed-bottom{position:fixed;inset-inline:0;z-index:1030}
.fixed-top{top:0}
.fixed-bottom{bottom:0}
${tiers(tier => `.sticky${tier}-top{position:sticky;top:0;z-index:1020}
.sticky${tier}-bottom{position:sticky;bottom:0;z-index:1020}`)}
.focus-ring:focus{
  outline:2px solid var(--bs-ring,var(--bs-primary));
  outline-offset:2px;
  box-shadow:var(--bs-focus-ring-x,0) var(--bs-focus-ring-y,0) var(--bs-focus-ring-blur,0) var(--bs-focus-ring-width) var(--bs-focus-ring-color);
}
.icon-link{display:inline-flex;gap:.4em;align-items:center;text-underline-offset:.25em}
.icon-link>:is(svg,img,.bi){flex:none;width:1em;height:1em;transition:transform .2s}
.icon-link-hover:is(:hover,:focus-visible)>:is(svg,img,.bi){transform:var(--bs-icon-link-transform,translateX(.2em) rotate(-8deg))}
.icon-link-hover:dir(rtl):is(:hover,:focus-visible)>:is(svg,img,.bi){transform:var(--bs-icon-link-transform,translateX(-.2em) rotate(8deg))}
`;

// Convert a property/value map to a family of classes. An empty
// suffix selects the base class. Extensions can import utility() at build time.
function family({name, property, values, states = [], important = true}, tier = '') {
  const entries = Array.isArray(values) ? values.map(v => [v, v]) : Object.entries(values);
  const props = [property].flat();
  const rules = [];
  for (const [suffix, value] of entries) {
    const selector = `.${name}${tier}${suffix === '' ? '' : '-' + suffix}`;
    const body = props.map(p => `${p}:${value}${important ? '!important' : ''}`).join(';');
    const guard = property === 'display' ? ':where(:not([hidden]))' : '';
    rules.push(`${selector}${guard}{${body}}`);
    for (const state of states) {
      rules.push(`${selector}-${state}${guard}:${state}{${body}}`);
    }
  }
  return rules.join('\n');
}

export function utility(config) {
  const rules = config.responsive ? tiers(tier => family(config, tier)) : family(config);
  return config.print ? `${rules}\n@media print{\n${family(config, '-print')}\n}` : rules;
}

const display = ['inline', 'inline-block', 'block', 'grid', 'inline-grid', 'table',
  'table-row', 'table-cell', 'flex', 'inline-flex', 'contents', 'none'];
const alignment = {start:'flex-start', end:'flex-end', center:'center'};
const spread = {between:'space-between', around:'space-around', evenly:'space-evenly'};
const item = {...alignment, baseline:'baseline', stretch:'stretch'};
const sides = { '':'', x:'-inline', y:'-block', t:'-top', e:'-inline-end', b:'-bottom', s:'-inline-start' };
const gaps = {...spacing};

function responsive(tier) {
  const rule = (name, property, values) => family({name, property, values}, tier);
  const rules = [
    rule('d', 'display', display),
    rule('float', 'float', {start:'inline-start', end:'inline-end', none:'none'}),
    rule('object-fit', 'object-fit', {contain:'contain', cover:'cover', fill:'fill', scale:'scale-down', none:'none'}),
    rule('text', 'text-align', ['start', 'end', 'center']),
    rule('flex', 'flex', {fill:'1 1 auto'}),
    rule('flex', 'flex-direction', ['row', 'column', 'row-reverse', 'column-reverse']),
    rule('flex', 'flex-wrap', ['wrap', 'nowrap', 'wrap-reverse']),
    rule('flex', 'flex-grow', {'grow-0':0, 'grow-1':1}),
    rule('flex', 'flex-shrink', {'shrink-0':0, 'shrink-1':1}),
    rule('justify-content', 'justify-content', {...alignment, ...spread}),
    rule('align-items', 'align-items', item),
    rule('align-self', 'align-self', {...item, auto:'auto'}),
    rule('align-content', 'align-content', {...alignment, ...spread, stretch:'stretch'}),
    rule('order', 'order', {first:-1, 0:0, 1:1, 2:2, 3:3, 4:4, 5:5, last:6}),
    rule('gap', 'gap', gaps),
    rule('row-gap', 'row-gap', gaps),
    rule('column-gap', 'column-gap', gaps),
  ];
  for (const [short, side] of Object.entries(sides)) {
    rules.push(
      rule('m' + short, 'margin' + side, {...gaps, auto:'auto'}),
      rule('p' + short, 'padding' + side, gaps)
    );
  }
  return rules.join('\n');
}

const rule = (name, property, values, states) => utility({name, property, values, states});
const positions = {0:'0', 50:'50%', 100:'100%'};
const sizes = {25:'25%', 50:'50%', 75:'75%', 100:'100%', auto:'auto'};
const opacity = {0:0, 10:.1, 25:.25, 50:.5, 75:.75, 100:1};

const appearance = [
  rule('position', 'position', ['static', 'relative', 'absolute', 'fixed', 'sticky']),
  rule('top', 'top', positions),
  rule('bottom', 'bottom', positions),
  rule('start', 'inset-inline-start', positions),
  rule('end', 'inset-inline-end', positions),
  rule('translate-middle', 'translate', {'':'-50% -50%', x:'-50% 0', y:'0 -50%'}),
  '.translate-middle:dir(rtl){translate:50% -50%!important}',
  '.translate-middle-x:dir(rtl){translate:50% 0!important}',
  rule('z', 'z-index', {n1:-1, 0:0, 1:1, 2:2, 3:3}),
  rule('opacity', 'opacity', opacity),
  rule('visible', 'visibility', {'':'visible'}),
  rule('invisible', 'visibility', {'':'hidden'}),
  rule('pe', 'pointer-events', ['none', 'auto']),
  rule('user-select', ['-webkit-user-select', 'user-select'], ['all', 'auto', 'none', 'text']),
  rule('shadow', 'box-shadow', {
    '':'var(--bs-box-shadow)', sm:'var(--bs-box-shadow-sm)',
    lg:'var(--bs-box-shadow-lg)', none:'none'
  }),
  rule('align', 'vertical-align', ['baseline', 'top', 'middle', 'bottom', 'text-bottom', 'text-top']),
  rule('font', 'font-family', {monospace:'var(--bs-font-monospace)'}),
  rule('fs', 'font-size', {
    1:'clamp(1.85rem,1.3rem + 2vw,2.6rem)', 2:'clamp(1.6rem,1.25rem + 1.5vw,2.15rem)',
    3:'clamp(1.45rem,1.25rem + .85vw,1.8rem)', 4:'clamp(1.25rem,1.1rem + .75vw,1.5rem)',
    5:'1.25rem', 6:'1rem'
  }),
  rule('fw', 'font-weight', {lighter:'lighter', light:300, normal:400, medium:500, semibold:600, bold:700, bolder:'bolder'}),
  rule('fst', 'font-style', ['italic', 'normal']),
  rule('lh', 'line-height', {1:1, sm:1.25, base:1.6, lg:2}),
  rule('text', 'text-transform', ['lowercase', 'uppercase', 'capitalize']),
  rule('text-decoration', 'text-decoration', ['none', 'underline', 'line-through']),
  rule('text', 'white-space', {wrap:'normal', nowrap:'nowrap'}),
  rule('text', 'overflow-wrap', {break:'anywhere'}),
];
for (const [dim, property] of [['w','width'], ['h','height']]) {
  appearance.push(
    rule(dim, property, sizes),
    rule('m' + dim, 'max-' + property, {100:'100%'}),
    rule('v' + dim, property, {100:`100v${dim}`}),
    rule('min-v' + dim, 'min-' + property, {100:`100v${dim}`}),
  );
}
for (const property of ['overflow', 'overflow-x', 'overflow-y']) {
  appearance.push(rule(property, property, ['auto', 'hidden', 'visible', 'scroll']));
}

// Border width and color go after the shorthand so they can override it.
const border = [];
const radii = {
  '':'var(--bs-border-radius)', 0:0, 1:'var(--bs-border-radius-sm)', 2:'var(--bs-border-radius)',
  3:'var(--bs-border-radius-lg)', 4:'var(--bs-border-radius-xl)', 5:'var(--bs-border-radius-xxl)',
  circle:'50%', pill:'var(--bs-border-radius-pill)'
};
const corners = {
  top:['start-start', 'start-end'], end:['start-end', 'end-end'],
  bottom:['end-start', 'end-end'], start:['start-start', 'end-start']
};
const edge = { '':'', top:'-top', end:'-inline-end', bottom:'-bottom', start:'-inline-start' };
for (const [key, side] of Object.entries(edge)) {
  const suffix = key ? '-' + key : '';
  const properties = key ? corners[key].map(corner => `border-${corner}-radius`) : 'border-radius';
  border.push(
    rule('border' + suffix, 'border' + side, {'':'var(--bs-border-width) var(--bs-border-style) var(--bs-border-color)', 0:'0'}),
    rule('rounded' + suffix, properties, radii)
  );
}
border.push(rule('border', 'border-width', {1:'1px', 2:'2px', 3:'3px', 4:'4px', 5:'5px'}));

// Opacity affects a single paint layer. Keep text inside translucent surfaces opaque.
const mix = (color, name) => `color-mix(in srgb,${color} calc(var(--bs-${name}-opacity,1) * 100%),transparent)`;
const palette = [
  rule('text', 'color', {
    reset:'inherit', body:mix('var(--bs-body-color)', 'text'), muted:'var(--bs-secondary-color)',
    'body-secondary':'var(--bs-secondary-color)', 'body-tertiary':'var(--bs-tertiary-color)',
    'body-emphasis':'var(--bs-emphasis-color)', 'white-50':'#ffffff80', 'black-50':'#00000080'
  }),
  rule('bg', 'background-color', {
    transparent:'transparent', body:mix('var(--bs-body-bg)', 'bg'), 'body-secondary':mix('var(--bs-secondary-bg)', 'bg'),
    'body-tertiary':mix('var(--bs-tertiary-bg)', 'bg')
  }),
  rule('bg', 'background-image', {gradient:'var(--bs-gradient)'}),
  rule('bg-opacity', '--bs-bg-opacity', opacity),
  rule('text-opacity', '--bs-text-opacity', opacity),
  rule('border-opacity', '--bs-border-opacity', opacity),
  rule('link-opacity', '--bs-link-opacity', opacity, ['hover']),
  rule('link-underline-opacity', '--bs-link-underline-opacity', opacity, ['hover']),
  rule('link-offset', 'text-underline-offset', {1:'.125em', 2:'.25em', 3:'.375em'}, ['hover']),
  rule('link-underline', 'text-decoration-line', {'':'underline'}),
];

for (const name of [...colors, 'white', 'black']) {
  const paint = colors.includes(name) ? `var(--bs-${name})` : name;
  palette.push(
    rule('text', 'color', {[name]:mix(paint, 'text')}),
    rule('border', 'border-color', {[name]:mix(paint, 'border')}),
    rule('bg', 'background-color', {[name]:mix(paint, 'bg')}),
  );
  if (!colors.includes(name)) continue;
  palette.push(
    rule('focus-ring', '--bs-ring', {[name]:paint}),
    rule('focus-ring', '--bs-focus-ring-color', {[name]:mix(paint, 'focus-ring')}),
    rule('bg', 'background-color', {[name + '-subtle']:`var(--bs-${name}-bg-subtle)`}),
    rule('border', 'border-color', {[name + '-subtle']:`var(--bs-${name}-border-subtle)`}),
    rule('text', 'color', {[name + '-emphasis']:`var(--bs-${name}-text-emphasis)`}),
    rule('text-bg', 'background-color', {[name]:mix(paint, 'bg')}),
    rule('text-bg', 'color', {[name]:`var(--bs-on-${name})`}),
    rule('link-underline', '--bs-underline', {[name]:paint})
  );
}
for (const name of [...colors, 'body-emphasis']) {
  const paint = name === 'body-emphasis' ? 'var(--bs-text)' : `var(--bs-${name}-text-emphasis)`;
  palette.push(
    `.link-${name}{--bs-link-paint:${paint}}`,
    `.link-${name}:is(:hover,:focus-visible){--bs-link-paint:color-mix(in srgb,${paint} 75%,var(--bs-text))}`
  );
}
const links = [...colors, 'body-emphasis'].map(name => '.link-' + name).join(',');
palette.push(`
:is(${links},[class*="link-opacity-"]){
  color:${mix('var(--bs-link-paint,var(--bs-primary-text))', 'link')}!important;
}
:is(${links},[class*="link-underline"]){
  text-decoration-color:${mix('var(--bs-underline,currentColor)', 'link-underline')}!important;
}
`);

export default [
  layout, tiers(grid), helpers, '/* Utilities */',
  tiers(responsive), ...appearance, ...border, ...palette,
  `@media print{\n${family({name:'d', property:'display', values:display}, '-print')}\n}`
].join('\n');
