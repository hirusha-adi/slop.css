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

// Convert a property/value map to a family of prefixed classes. An empty
// suffix selects the base class. Extensions can import utility() at build time.
function family({name, property, values, states = [], important = true}, tier = '') {
  const entries = Array.isArray(values) ? values.map(v => [v, v]) : Object.entries(values);
  const props = [property].flat();
  const rules = [];
  for (const [suffix, value] of entries) {
    const selector = `.sl-${name}${tier}${suffix === '' ? '' : '-' + suffix}`;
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
const opacity = {0:'0%', 10:'10%', 25:'25%', 50:'50%', 75:'75%', 100:'100%'};

const appearance = [
  rule('position', 'position', ['static', 'relative', 'absolute', 'fixed', 'sticky']),
  rule('top', 'top', positions),
  rule('bottom', 'bottom', positions),
  rule('start', 'inset-inline-start', positions),
  rule('end', 'inset-inline-end', positions),
  rule('translate-middle', 'translate', {'':'-50% -50%', x:'-50% 0', y:'0 -50%'}),
  '.sl-translate-middle:dir(rtl){translate:50% -50%!important}',
  '.sl-translate-middle-x:dir(rtl){translate:50% 0!important}',
  rule('z', 'z-index', {n1:-1, 0:0, 1:1, 2:2, 3:3}),
  rule('opacity', 'opacity', opacity),
  rule('visible', 'visibility', {'':'visible'}),
  rule('invisible', 'visibility', {'':'hidden'}),
  rule('pe', 'pointer-events', ['none', 'auto']),
  rule('user-select', ['-webkit-user-select', 'user-select'], ['all', 'auto', 'none', 'text']),
  rule('shadow', 'box-shadow', {
    '':'var(--sl-shadow)', sm:'0 3px 10px #6627981f',
    lg:'0 20px 60px -15px #772fee55,0 6px 18px #ab46d626', none:'none'
  }),
  rule('align', 'vertical-align', ['baseline', 'top', 'middle', 'bottom', 'text-bottom', 'text-top']),
  rule('font', 'font-family', {monospace:'var(--sl-mono)'}),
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
  '':'var(--sl-radius)', 0:0, 1:'.35rem', 2:'.6rem', 3:'.9rem',
  4:'1.25rem', 5:'1.75rem', circle:'50%', pill:'999rem'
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
    rule('border' + suffix, 'border' + side, {'':'1px solid var(--sl-border)', 0:'0'}),
    rule('rounded' + suffix, properties, radii)
  );
}
border.push(rule('border', 'border-width', {1:'1px', 2:'2px', 3:'3px', 4:'4px', 5:'5px'}));

// Opacity affects a single paint layer. Keep text inside translucent surfaces opaque.
const mix = (color, name) => `color-mix(in srgb,${color} var(--sl-${name}-opacity,100%),transparent)`;
const palette = [
  rule('text', 'color', {
    reset:'inherit', body:'var(--sl-text)', muted:'var(--sl-muted)',
    'body-secondary':'var(--sl-muted)', 'body-tertiary':'color-mix(in srgb,var(--sl-text) 65%,transparent)',
    'body-emphasis':'var(--sl-text)', 'white-50':'#ffffff80', 'black-50':'#00000080'
  }),
  rule('bg', 'background-color', {
    transparent:'transparent', body:'var(--sl-bg)', 'body-secondary':'var(--sl-surface)',
    'body-tertiary':'color-mix(in srgb,var(--sl-primary) 7%,var(--sl-bg))'
  }),
  rule('bg', 'background-image', {gradient:'var(--sl-gradient)'}),
  rule('bg-opacity', '--sl-bg-opacity', opacity),
  rule('text-opacity', '--sl-text-opacity', opacity),
  rule('border-opacity', '--sl-border-opacity', opacity),
  rule('link-opacity', '--sl-link-opacity', opacity, ['hover']),
  rule('link-underline-opacity', '--sl-link-underline-opacity', opacity, ['hover']),
  rule('link-offset', 'text-underline-offset', {1:'.125em', 2:'.25em', 3:'.375em'}, ['hover']),
  rule('link-underline', 'text-decoration-line', {'':'underline'}),
];

for (const name of [...colors, 'white', 'black']) {
  const paint = colors.includes(name) ? `var(--sl-${name})` : name;
  palette.push(
    rule('text', 'color', {[name]:mix(paint, 'text')}),
    rule('border', 'border-color', {[name]:mix(paint, 'border')}),
    rule('bg', 'background-color', {[name]:mix(paint, 'bg')}),
  );
  if (!colors.includes(name)) continue;
  palette.push(
    rule('focus-ring', '--sl-ring', {[name]:paint}),
    rule('bg', 'background-color', {[name + '-subtle']:`var(--sl-${name}-subtle)`}),
    rule('border', 'border-color', {[name + '-subtle']:`var(--sl-${name}-border)`}),
    rule('text', 'color', {[name + '-emphasis']:`var(--sl-${name}-text)`}),
    rule('text-bg', 'background-color', {[name]:mix(paint, 'bg')}),
    rule('text-bg', 'color', {[name]:`var(--sl-on-${name})`}),
    rule('link-underline', '--sl-underline', {[name]:paint})
  );
}
for (const name of [...colors, 'body-emphasis']) {
  const paint = name === 'body-emphasis' ? 'var(--sl-text)' : `var(--sl-${name}-text)`;
  palette.push(
    `.sl-link-${name}{--sl-link-paint:${paint}}`,
    `.sl-link-${name}:is(:hover,:focus-visible){--sl-link-paint:color-mix(in srgb,${paint} 75%,var(--sl-text))}`
  );
}
const links = [...colors, 'body-emphasis'].map(name => '.sl-link-' + name).join(',');
palette.push(`
:is(${links},[class*="sl-link-opacity-"]){
  color:${mix('var(--sl-link-paint,var(--sl-primary-text))', 'link')}!important;
}
:is(${links},[class*="sl-link-underline"]){
  text-decoration-color:${mix('var(--sl-underline,currentColor)', 'link-underline')}!important;
}
`);

export default [
  layout, tiers(grid), helpers, '/* Utilities */',
  tiers(responsive), ...appearance, ...border, ...palette,
  `@media print{\n${family({name:'d', property:'display', values:display}, '-print')}\n}`
].join('\n');
