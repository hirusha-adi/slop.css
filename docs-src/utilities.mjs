import { breakpoints, containers, spacing, colors } from '../src/utilities.mjs';

const page = group => (slug, title, intro, ...sections) => ({group, slug, title, intro, sections});
const layout = page('layout');
const helper = page('helpers');
const utility = page('utilities');
const example = (title, text, demo) => ({title, text, demo});
const reference = (title, text, headings, rows) => ({
  title, text,
  html: `<div class="table-responsive">
    <table class="table table-striped table-sm">
      <thead><tr>${headings.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`
});

const codeList = items => items.map(item => `<code>${item}</code>`).join(', ');
const tones = codeList(colors);
const tile = (label, color = 'primary') =>
  `<div class="bg-${color}-subtle text-${color}-emphasis rounded-3 p-2 text-center text-break">${label}</div>`;
const cols = (classes, items) => `<div class="row ${classes}">
${items.map(([span, label, color]) => `  <div class="${span}">${tile(label, color)}</div>`).join('\n')}
</div>`;
const sparkle = '%ROOT%demo/sparkle.webp';
const robot = '%ROOT%demo/robot.webp';
const gridUrl = '%ROOT%docs/layout/grid/index.html';
const spacingUrl = '%ROOT%docs/utilities/spacing/index.html';
const media = (asset, size) => `<img src="${asset}" width="${size}" height="${size}" alt="">`;
const group = (html, className = 'hstack flex-wrap gap-2') =>
  `<div class="${className}">\n${html.map(item => '  ' + item).join('\n')}\n</div>`;

const layouts = [
  layout('breakpoints', 'Breakpoints', 'Use one layout on small screens and layer on changes as the viewport grows.',
    example('Resize the preview', 'The base styles apply at every width. At 768px the first label disappears and the second appears. The trigger is viewport width, even inside a narrow card.',
      `<span class="d-md-none badge badge-info">Compact mode</span>
<span class="d-none d-md-inline-block badge badge-primary">Room for more gradients</span>`),
    reference('Breakpoint scale', 'Insert the tier between the utility and its value. A larger tier supersedes a smaller one for the same property.',
      ['Tier', 'Minimum width', 'Two equal columns'], [
        ['Base', '0', '<code>.col-6</code>'],
        ...Object.entries(breakpoints).map(([key, px]) => [key, px + 'px', `<code>.col-${key}-6</code>`]),
      ]),
    example('Change at multiple widths', 'This row holds one tile per line by default, two from the small tier, and three from the large tier.',
      cols('row-cols-1 row-cols-sm-2 row-cols-lg-3 g-2', [['col', 'Prompt'], ['col', 'Render', 'info'], ['col', 'Export', 'success']]))),

  layout('containers', 'Containers', 'Center content, give it breathing room and choose how wide it can grow.',
    example('Constrained content', 'Wrap a row in <code>.container</code>. Its half gutters absorb the negative margins on each side of the row.',
      `<div class="container">
  <div class="row g-2">
    <div class="col-8">${tile('Editor')}</div>
    <div class="col-4">${tile('Tools', 'info')}</div>
  </div>
</div>`),
    example('Fluid or delayed', 'A fluid container always fills its parent. The second stays fluid until the large breakpoint, then uses the same caps as a standard container.',
      `<div class="container-fluid bg-primary-subtle py-2 rounded">Fluid toolbar</div>
<div class="container-lg bg-info-subtle py-2 rounded mt-2">Centered workspace</div>`),
    reference('Width limits', 'Each responsive container starts applying caps at the tier in its name. Below 576px, all containers are fluid.',
      ['Class', 'First cap', 'First active at'],
      Object.entries(containers).map(([key, max]) => [`<code>.container-${key}</code>`, max + 'px', breakpoints[key] + 'px']))),

  layout('grid', 'Grid', 'Compose twelve-column rows that wrap, stack and nest without writing a media query.',
    example('Equal widths', 'Place <code>.col</code> children directly inside a <code>.row</code>. Each child takes an equal share of the free space.',
      cols('g-2', [['col','Draft'], ['col','Polish','info'], ['col','Ship','success']])),
    example('Twelve units', 'A number after <code>col-</code> sets the span from 1 through 12. Both columns start full width, then split into two thirds and one third at the medium tier.',
      cols('g-3', [['col-12 col-md-8','Generated copy'], ['col-12 col-md-4','Sources','warning']])),
    example('Set a count on the parent', 'Use <code>.row-cols-1</code> through <code>.row-cols-6</code> for repeating cards. Set the suffix to <code>auto</code> to size cards to their contents.',
      cols('row-cols-2 row-cols-md-3 g-2', ['Aurora','Nebula','Prism','Halo','Nova','Vortex'].map((name, i) => ['col', name, colors[i]]))),
    example('Nest a row', 'Start a new row inside a column for a second twelve-unit layout. Nested rows reset the gutter defaults.',
      `<div class="row g-2">
  <div class="col-4">${tile('Filters')}</div>
  <div class="col-8">
    <div class="row g-2">
      <div class="col-6">${tile('Before','info')}</div>
      <div class="col-6">${tile('After','success')}</div>
    </div>
  </div>
</div>`)),

  layout('columns', 'Columns', 'Mix flexible, fixed and content-sized columns in the same row.',
    example('Fill the remaining space', 'Set a compact label to <code>.col-auto</code> and let its neighbor take the rest. Use <code>.align-self-center</code> to align just one child.',
      cols('g-2', [['col-auto align-self-center','✦'], ['col','Autocomplete','info']])),
    example('Leave a gap', 'Offsets add a logical starting margin in twelfths. The last tile moves two units at the medium tier and returns to zero at the extra-large tier.',
      cols('g-2', [['col-5','Source'], ['col-5 offset-md-2 offset-xl-0','Output','success']])),
    example('Reorder at a breakpoint', 'Order utilities change the visual arrangement only. Keep reading and focus order meaningful in the HTML.',
      cols('g-2', [['col order-md-last','Logs','warning'], ['col','Preview']]))),

  layout('gutters', 'Gutters', 'Control the padding between adjacent columns and the spacing between wrapped rows.',
    example('One size on both axes', 'Apply the gutter to a row. Each column gets half of the horizontal gutter on each side. Paint the inner element so the gap stays visible.',
      cols('row-cols-2 g-3', [['col','A'],['col','B'],['col','C'],['col','D']])),
    example('Separate horizontal and vertical gaps', 'Use <code>.gx-*</code> for horizontal padding and <code>.gy-*</code> for vertical margins. Values 0 through 5 follow the <a href="%ROOT%docs/utilities/spacing/index.html">spacing scale</a>. Increase the outer padding to match very wide gutters.',
      cols('row-cols-2 gx-1 gy-3 gx-md-4', [['col','Alpha'],['col','Beta','info'],['col','Gamma'],['col','Delta','info']])),
    example('Flush columns', 'Use <code>.g-0</code> to remove both gutters. The row then stays inside the parent without negative margins.',
      `<div class="row g-0 rounded overflow-hidden text-center">
  <div class="col text-bg-primary p-2">Prompt</div>
  <div class="col text-bg-info p-2">Result</div>
</div>`)),

  layout('utilities', 'Layout utilities', 'Combine small display, spacing and sizing rules to arrange common interface elements.',
    example('Responsive toolbar', 'Show a column of actions first. At medium widths switch to a horizontal bar with the link at the far end.',
      `<div class="d-flex flex-column flex-md-row align-items-md-center gap-2">
  <strong>✦ Workspace</strong>
  <a class="btn btn-primary ms-md-auto" href="${gridUrl}">Open grid guide</a>
</div>`),
    example('Centered panel', 'Auto inline margins split the remaining space. A percentage width follows the parent.',
      `<div class="w-75 mx-auto p-3 text-center bg-primary-subtle rounded">
  You have reached the center of the internet.
</div>`),
    example('Pin a corner', 'A positioned parent gives its absolute child a local coordinate system.',
      `<div class="position-relative pt-3 pe-3">
  ${tile('Latest build')}
  <span class="badge badge-success position-absolute top-0 end-0">New</span>
</div>`)),

  layout('z-index', 'Z-index', 'Keep small overlaps local and reserve larger stacking levels for navigation and overlays.',
    example('Local stacking context', 'The parent starts a context with <code>.z-0</code>. Even the highest child stays within it. Switch the numbers to bring a different tile forward.',
      `<div class="position-relative z-0" style="height: 6rem">
  <div class="position-absolute z-2 top-0 start-0 w-75 text-bg-primary rounded p-3">Front layer</div>
  <div class="position-absolute z-1 bottom-0 end-0 w-75 text-bg-info text-end rounded p-3">Back layer</div>
</div>`),
    reference('Layer scale', 'Use local levels for positioned, grid or flex children. Modal dialogs in the browser top layer sit above ordinary stacking contexts.',
      ['Context','Level'], [
        ['Local utility scale','−1 through 3'],['Dropdowns','1000'],['Sticky helpers','1020'],['Fixed helpers','1030']
      ])),

  layout('css-grid', 'CSS Grid', 'Place panels on explicit tracks with a second grid based on native CSS Grid.',
    example('Spans and start lines', 'A <code>.grid</code> has twelve equal tracks and a 1.5rem gap. Set each span with <code>.g-col-1</code> through <code>.g-col-12</code>. Start classes choose a grid line independent of the span.',
      `<div class="grid gap-2">
  <div class="g-col-12 g-col-md-7">${tile('Timeline')}</div>
  <div class="g-col-12 g-start-md-9 g-col-md-4">${tile('Notes','info')}</div>
</div>`),
    example('Choose a track count', 'Override <code>--bs-columns</code>, <code>--bs-rows</code> or <code>--bs-gap</code> on a grid. Each unassigned child fills one track. These properties inherit into nested grids.',
      `<div class="grid" style="--bs-columns: 3; --bs-gap: .5rem">
  <div class="g-col-2">${tile('Wide')}</div>
  ${tile('One','success')}
  ${tile('Two','info')}
  <div class="g-col-2">${tile('Wide')}</div>
</div>`)),
];

const helpers = [
  helper('clearfix', 'Clearfix', 'Keep a wrapper tall enough for its floated children.',
    example('Two floated labels', 'Place <code>.clearfix</code> on the parent. Its generated block clears both sides, even when every child floats.',
      `<div class="clearfix p-3 border rounded">
  <span class="float-start badge badge-primary">Draft</span>
  <span class="float-end badge badge-success">Synced</span>
</div>`),
    example('End the wrap', 'Use a separate clearing wrapper when the next paragraph needs a fresh line under an image.',
      `<div class="clearfix">
  <img class="float-start me-3" src="${robot}" width="76" alt="">
  <strong>Chat assistant</strong>
</div>
<p class="mb-0">This caption starts below the assistant.</p>`)),

  helper('color-background', 'Color and background', 'Pick a background and its matching foreground color with one class.',
    example('Paired colors', `Use <code>.text-bg-*</code> with ${tones}. Each pair uses the theme’s <code>--bs-on-*</code> foreground token.`,
      group(colors.map(name => `<span class="text-bg-${name} rounded-pill px-3 py-1">${name}</span>`))),
    example('Highlight a notice', 'Include the outcome in words. If you change the background token, also check contrast against its foreground.',
      `<div class="text-bg-warning rounded p-3">
  <strong>Only two prompts left.</strong> Use them wisely.
</div>`)),

  helper('colored-links', 'Colored links', 'Give links a theme color that adapts to hover, focus and dark mode.',
    example('Semantic choices', 'Use <code>.link-*</code> with a theme color or <code>body-emphasis</code>. The underline keeps links recognizable without relying on hue.',
      group([...colors, 'body-emphasis'].map(name => `<a class="link-${name}" href="${gridUrl}">${name}</a>`), 'hstack gap-3 flex-wrap')),
    example('Adjust the underline', 'Combine a colored link with underline opacity utilities to make the line stronger on hover.',
      `<a class="link-success link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" href="${spacingUrl}">Review spacing</a>`)),

  helper('focus-ring', 'Focus ring', 'Show keyboard users exactly where their next action will land.',
    example('Tab through the links', 'The ring draws an outline with a soft halo on focus. Add <code>.focus-ring-*</code> to change its color while retaining the outline.',
      group([
        `<a class="focus-ring rounded-1" href="${gridUrl}">Grid</a>`,
        `<a class="focus-ring focus-ring-success rounded-1" href="${spacingUrl}">Spacing</a>`
      ], 'hstack gap-4')),
    example('Use a custom color', 'Override <code>--bs-focus-ring-color</code> on a single target. Check that both the text and the outline stand out against the surrounding surface.',
      `<a class="focus-ring rounded-2" style="--bs-focus-ring-color: var(--bs-pink)" href="${gridUrl}">Explore layouts</a>`)),

  helper('icon-link', 'Icon link', 'Align an icon and a link label without adjusting the line height by hand.',
    example('Leading icon', 'Place a direct <code>img</code>, <code>svg</code> or <code>.bi</code> inside the link. Give decorative images empty alt text.',
      `<a class="icon-link" href="${gridUrl}">
  <img src="${sparkle}" alt=""> Build a grid
</a>`),
    example('Trailing motion', 'Add <code>.icon-link-hover</code> to move the icon on hover or keyboard focus. The direction follows the writing direction.',
      `<a class="icon-link icon-link-hover" href="${spacingUrl}">
  Spacing guide <span class="bi" aria-hidden="true">→</span>
</a>`)),

  helper('position', 'Position', 'Keep important navigation within reach as the page scrolls.',
    example('Sticky header', 'Use <code>.sticky-top</code> or <code>.sticky-bottom</code> in a scrolling area. A sticky element stops at the end of its parent. Scroll this list to see the pinned title.',
      `<div class="overflow-auto rounded-3 border" tabindex="0" role="region" aria-label="Prompt history" style="height: 9rem">
  <div class="sticky-top text-bg-primary p-2">Prompt history</div>
  <ol class="my-2 lh-lg">
    <li>Make the logo bigger.</li>
    <li>Make it a bit smaller.</li>
    <li>Move it left.</li>
    <li>Actually, center it.</li>
    <li>Restore version one.</li>
  </ol>
</div>`),
    {title:'Viewport edges', text:'Use <code>.fixed-top</code> or <code>.fixed-bottom</code> for a full-width viewport bar. Reserve space in your page to keep the bar from covering content. Sticky helpers also accept breakpoints, such as <code>.sticky-lg-top</code>.',
      code:`<footer class="fixed-bottom text-bg-dark p-3">All changes saved</footer>`}),

  helper('ratio', 'Ratio', 'Reserve a predictable space for a video, image or app preview before it loads.',
    example('Wide preview', 'Put one child inside <code>.ratio</code>. The default is a square. Standard modifiers are <code>1x1</code>, <code>4x3</code>, <code>16x9</code> and <code>21x9</code>.',
      `<div class="ratio ratio-16x9 rounded bg-primary-subtle overflow-hidden">
  <img class="object-fit-contain p-3" src="${robot}" alt="Smiling robot">
</div>`),
    example('A custom frame', 'Express the height as a percentage of the width in <code>--bs-aspect-ratio</code>. The child fills the frame, so set an object fit on media.',
      `<div class="ratio bg-info-subtle rounded" style="--bs-aspect-ratio: 33.3333%">
  <img class="object-fit-contain" src="${sparkle}" alt="Purple star">
</div>`)),

  helper('stacks', 'Stacks', 'Arrange a short run of elements in a row or column with consistent gaps.',
    example('Horizontal stack', 'A horizontal stack centers items vertically. Use <code>.ms-auto</code> to send the last item to the opposite edge. Allow wrapping for longer labels.',
      group([media(robot,40),'<strong>Slop bot</strong>', '<span class="badge badge-success ms-auto">Online</span>'])),
    example('Vertical stack', 'A vertical stack stretches children across its width. Add <code>.gap-*</code> to space children without margin rules.',
      group([tile('Read the brief'),tile('Generate a gradient','info'),tile('Add another gradient','danger')], 'vstack gap-2'))),

  helper('stretched-link', 'Stretched link', 'Turn a complete tile into a clickable target for a single link.',
    example('Open a guide', 'A transparent pseudo-element extends the link to the nearest positioned ancestor. Keep only one interactive element in that area.',
      `<article class="position-relative bg-primary-subtle rounded p-4">
  <h3 class="h5"><a class="stretched-link" href="${gridUrl}">Twelve-column grid</a></h3>
  <p class="mb-0">Select any part of this panel to open the guide.</p>
</article>`),
    example('Limit the hit area', 'Position an inner wrapper to keep adjacent content selectable. An ancestor with a transform can also establish the containing block.',
      `<div class="vstack gap-2">
  <div class="position-relative p-3 border rounded">
    <a class="stretched-link" href="${spacingUrl}">Spacing scale</a>
  </div>
  <small>The release note stays outside the link.</small>
</div>`)),

  helper('text-truncation', 'Text truncation', 'Trim a long label to one line with an ellipsis while keeping the full text in the document.',
    example('Constrain the width', 'Apply <code>.text-truncate</code> to a block with a width limit. For inline text, add <code>.d-inline-block</code>.',
      `<span class="d-inline-block text-truncate" style="max-width: 14ch">final-final-approved-v42.svg</span>`),
    example('Keep a trailing badge', 'A flex child with <code>min-width: 0</code> can shrink. Keep the badge at its natural width with <code>.flex-shrink-0</code>.',
      `<div class="hstack gap-3" style="max-width: 20rem">
  <span class="text-truncate" style="min-width: 0">The most revolutionary dashboard in the universe</span>
  <span class="badge badge-info flex-shrink-0">Draft</span>
</div>`)),

  helper('vertical-rule', 'Vertical rule', 'Separate related items in a horizontal stack with a subtle vertical line.',
    example('Separate two labels', 'The divider stretches to match the stack height and uses the current text color. Hide decorative lines from assistive technologies.',
      group(['<strong>Exports</strong>', '<span class="vr" aria-hidden="true"></span>', '12 today'])),
    example('Tint the divider', 'Use text color and opacity utilities to make the line more prominent.',
      group([media(sparkle,48),'<span aria-hidden="true" class="vr text-primary opacity-75"></span>','<span>AI assisted</span>']))),

  helper('visually-hidden', 'Visually hidden', 'Provide screen readers with a little more context than the visible label.',
    example('Explain an icon', 'A visually hidden span contributes to the accessible name. Use a visible label for essential instructions.',
      `<a href="${gridUrl}" class="btn btn-primary">
  <span aria-hidden="true">✦</span>
  <span class="visually-hidden">Read the grid guide</span>
</a>`),
    example('Reveal on keyboard focus', 'Tab into this example to reveal a skip link. The focusable variation also works on a wrapper around several links.',
      `<a class="visually-hidden-focusable" href="#preview-target">Skip to summary</a>
<div class="p-3 bg-primary-subtle rounded">Prompt preview</div>
<p id="preview-target" tabindex="-1" class="mt-2 mb-0">Summary of changes</p>`)),
];

const utilities = [
  utility('api', 'Utility API', 'Generate your own utility families with the same build-time function as the main stylesheet.',
    {title:'Add a property', text:'From the repository root, save this as <code>extend.mjs</code> and run <code>node extend.mjs</code>. Link the generated stylesheet after the main bundle. Node is only needed while generating CSS.',
      code:`import { writeFileSync } from 'node:fs';
import { utility } from './src/utilities.mjs';

const css = utility({
  name: 'tracking',
  property: 'letter-spacing',
  values: { snug: '-.03em', wide: '.08em' },
  responsive: true,
  states: ['hover', 'focus-visible']
});
writeFileSync('tracking.css', css);`, lang:'js'},
    {title:'Apply the result', text:'The generator inserts each breakpoint before the value and each state after it. The final class takes effect only while the element matches its pseudo-class.',
      code:`<a class="tracking-snug tracking-md-wide-hover" href="${gridUrl}">Track changes</a>`},
    reference('Generator options', 'The return value is a CSS string. Only pass trusted build configuration to the generator.',
      ['Option','Meaning'], [
        ['<code>name</code>','Class stem, such as <code>tracking</code>'],
        ['<code>property</code>','One CSS property or an array of properties sharing each value'],
        ['<code>values</code>','A suffix map or array of literal values. An empty suffix yields a bare class.'],
        ['<code>responsive</code>','Enable every breakpoint. Defaults to false.'],
        ['<code>print</code>','Add print-only variants. Defaults to false.'],
        ['<code>states</code>','An array of pseudo-class names without leading punctuation'],
        ['<code>important</code>','Emit important declarations by default. Pass false for softer defaults.']
      ]),
    example('Built-in utility output', 'The existing responsive margin and alignment families use the same class structure.',
      `<div class="m-1 m-md-3 text-start text-md-center">Switch to a wider screen</div>`)),

  utility('background', 'Background', 'Layer a brand color, a quiet tint or a very loud gradient behind your content.',
    example('Theme swatches', `Use <code>.bg-*</code> with ${tones}. Subtle colors have a matching text emphasis variant. The body, body-secondary and body-tertiary options follow the active theme.`,
      group(colors.map(name => tile(name, name)))),
    example('Tint one layer', 'The background opacity steps are 0, 10, 25, 50, 75 and 100. The text remains opaque.',
      `<div class="bg-primary bg-opacity-10 text-primary-emphasis p-3 rounded">Ten percent purple</div>`),
    example('Turn up the gradient', 'Use <code>.bg-gradient</code> for the signature spectrum. The helper sets a background image. Choose a readable text color separately.',
      `<div class="bg-gradient text-white fw-bold rounded p-4">100% AI assisted ✦</div>`)),

  utility('borders', 'Borders', 'Separate surfaces with a tint, an edge or a generous corner radius.',
    example('Add and remove edges', 'Use <code>.border</code> on every edge, or append <code>top</code>, <code>bottom</code>, <code>start</code> or <code>end</code> for one side. Append <code>-0</code> to remove an edge.',
      group(['border', 'border-start', 'border-bottom', 'border border-end-0'].map(name =>
        `<span class="${name} p-2 border-primary">${name.replace('border border-end-0','Open end')}</span>`))),
    example('Width and tint', 'Choose a width from 1 to 5 pixels and a theme color. Opacity applies to solid color classes. Subtle borders use a separate adaptive token.',
      `<div class="border border-3 border-primary border-opacity-50 p-3 rounded">Half strength</div>
<div class="border border-success-subtle p-3 rounded mt-2">Soft outline</div>`),
    example('Round corners', 'Use <code>.rounded</code> for the theme radius. The scale runs from 0 to 5. Use <code>circle</code> on a square or <code>pill</code> on a longer shape. A side can come first, as in <code>.rounded-top-4</code>.',
      group([0,1,2,3,4,5,'pill'].map(value => `<span class="p-3 text-bg-primary rounded-${value}">${value}</span>`)))),

  utility('colors', 'Colors', 'Choose text colors that reinforce the meaning of a label or message.',
    example('Adaptive emphasis', 'The <code>-emphasis</code> family uses theme-aware foreground tokens. Switch between light and dark to see the difference.',
      group(colors.map(name => `<strong class="text-${name}-emphasis text-capitalize">${name}</strong>`))),
    example('Body colors', 'Use body for standard text, body-secondary or body-tertiary for supporting copy, and reset to inherit the parent’s color.',
      `<p class="text-body">Export finished.</p>
<p class="text-body-secondary">Saved as <a class="text-reset" href="${sparkle}">sparkle.webp</a></p>
<small class="text-body-tertiary">One file</small>`),
    example('Fixed colors and opacity', 'Use <code>.text-*</code> with a theme color, white or black for a fixed hue. Apply opacity to a color utility. Check contrast over the intended background.',
      `<span class="d-inline-block bg-dark text-white text-opacity-75 rounded p-3">75% white</span>`)),

  utility('display', 'Display', 'Switch layout models or remove an element from the layout at a breakpoint.',
    example('Change display by width', 'Hide the supplementary label below 576px. Elements hidden with display none also leave the accessibility tree. The HTML hidden attribute takes priority over display utilities.',
      `<span class="badge badge-success">Live</span>
<span class="d-none d-sm-inline">All systems operational</span>`),
    example('Print only', 'Open print preview to see the second line instead of the first. Insert <code>print</code> in the breakpoint position.',
      `<span class="d-print-none">Interactive preview</span>
<span class="d-none d-print-block">Printed copy</span>`),
    reference('Display values', 'Use these names after <code>.d-</code> or a responsive stem like <code>.d-lg-</code>.',
      ['Layout','Suffixes'],[
        ['Flow','inline, inline-block, block, contents'],['Flex and grid','flex, inline-flex, grid, inline-grid'],
        ['Tables','table, table-row, table-cell'],['Hide','none']
      ])),

  utility('flex', 'Flex', 'Align and distribute items when the content decides how much space it needs.',
    example('Direction and wrapping', 'Start with <code>.d-flex</code> or <code>.d-inline-flex</code>. Switch between row, column and their reverse variants with <code>.flex-*</code>. Wrapping options are wrap, nowrap and wrap-reverse.',
      group([tile('Blog'),tile('Gallery','info'),tile('Archive','success')], 'd-flex flex-column flex-sm-row flex-wrap gap-2')),
    example('Two alignment axes', 'Use justify-content for the main axis and align-items for the cross axis. Override the alignment for a single item with align-self.',
      `<div class="d-flex justify-content-between align-items-center gap-1" style="min-height: 6rem">
  ${tile('Start')}
  <span class="align-self-end badge badge-success">Bottom</span>
  ${tile('End','info')}
</div>`),
    example('Grow and shrink', 'A growing child takes up remaining room. Set shrink to zero on the item that needs its original size. Use <code>.flex-fill</code> to start with the content width and share extra space.',
      `<div class="hstack gap-2">
  <div class="flex-grow-1">${tile('Queue')}</div>
  <span class="flex-shrink-0 badge badge-primary">3</span>
</div>`),
    reference('Responsive families', 'Each family accepts a tier before the value. Examples include <code>.justify-content-md-between</code> and <code>.flex-lg-grow-1</code>.',
      ['Stem','Values'],[
        ['justify-content','start, center, end, between, around, evenly'],
        ['align-items','start, center, end, baseline, stretch'],
        ['align-self','All item values and auto'],
        ['align-content','start, center, end, between, around, evenly, stretch'],
        ['flex','fill, grow-0, grow-1, shrink-0, shrink-1, direction and wrap values'],
        ['order','first, 0 through 5, last']
      ])),

  utility('float', 'Float', 'Wrap running text around an image on the logical start or end edge.',
    example('Logical start', 'The start edge follows the text direction. Wrap the paragraph and the image in a clearfix parent to contain the float.',
      `<div class="clearfix">
  <img src="${robot}" width="74" class="float-start me-3" alt="">
  Our resident robot reviewed this paragraph and suggested another twelve adjectives.
</div>`),
    example('Float on wider screens', 'Use <code>.float-none</code> to clear a previous float. Floats have no effect on flex or grid items.',
      `<div class="clearfix">
  <img src="${sparkle}" width="64" class="d-block float-none float-sm-end" alt="">
  On wider screens the sparkle moves to the far edge.
</div>`)),

  utility('interactions', 'Interactions', 'Control text selection and pointer targeting independently of keyboard navigation.',
    example('Select a whole value', 'Click this code to select all of it. Use <code>.user-select-none</code> sparingly on decorative labels, or restore normal selection with <code>.user-select-auto</code>.',
      `<code class="user-select-all">slop-theme-violet</code>`),
    example('Let a click pass through', 'The sparkle sits above the link. <code>.pe-none</code> lets clicks reach the link beneath it. Use <code>.pe-auto</code> to opt a child back in. A disabled button still needs the native disabled attribute.',
      `<div class="position-relative d-inline-block">
  <a href="${gridUrl}" class="btn btn-primary pe-5">Read the guide</a>
  <img class="position-absolute end-0 top-50 translate-middle-y pe-none me-2" width="28" src="${sparkle}" alt="">
</div>`)),

  utility('link', 'Link', 'Style a link’s underline separately from its text.',
    example('Underline color and offset', 'Use <code>.link-underline</code> to add a line and <code>.link-underline-*</code> for its color. Offset values 1, 2 and 3 move the line down by increasing amounts.',
      group([1,2,3].map(n => `<a href="${spacingUrl}" class="link-underline link-underline-danger link-offset-${n}">Offset ${n}</a>`), 'hstack flex-wrap gap-4')),
    example('Change on hover', 'Add <code>-hover</code> to opacity and offset utilities. Both opacity families accept 0, 10, 25, 50, 75 and 100. Keep links readable before interaction.',
      `<a href="${spacingUrl}" class="link-primary link-underline-opacity-25 link-underline-opacity-100-hover link-offset-3-hover">
  Read the spacing guide
</a>`)),

  utility('object-fit', 'Object fit', 'Choose how an image or video fits its frame when their proportions differ.',
    example('Contain, cover and fill', 'Contain preserves the full image. Cover crops it to fill the frame. Fill stretches it. Use none for intrinsic size, or scale to shrink only when necessary.',
      group(['contain','cover','fill'].map(name => `<figure class="m-0 text-center">
    <img class="object-fit-${name} rounded bg-primary-subtle" src="${robot}" width="126" height="76" alt="">
    <figcaption>${name}</figcaption>
  </figure>`))),
    example('Responsive crop', 'Use <code>.object-fit-md-cover</code> to change the crop from 768px. Set a height or a ratio so the browser has a frame to fill.',
      `<img class="w-100 object-fit-contain object-fit-md-cover bg-primary-subtle rounded" height="136" src="${sparkle}" alt="A glossy star">`)),

  utility('opacity', 'Opacity', 'Fade an entire element, including its background, text and children.',
    example('Compare levels', 'The suffix is a percentage. Use 0, 10, 25, 50, 75 or 100. These decorative stars keep their visible labels outside the faded element.',
      group([10,25,50,75,100].map(n => `<figure class="m-0 text-center">
    <img class="opacity-${n}" src="${sparkle}" width="52" alt="">
    <figcaption>${n}%</figcaption>
  </figure>`))),
    example('Fade only the background', 'A transparent control can still receive clicks and keyboard focus. Use a background opacity utility when the text needs to stay clear.',
      `<div class="bg-primary bg-opacity-10 p-3 rounded">Draft preview</div>`)),

  utility('overflow', 'Overflow', 'Choose which edges clip content and which ones allow scrolling.',
    example('Vertical scroll area', 'Set a height constraint first. The auto value shows a scrollbar when needed. Give a keyboard-scrollable area a name and a tab stop.',
      `<div class="overflow-y-auto border rounded p-2" tabindex="0" role="region" aria-label="Recent renders" style="max-height: 7rem">
  ${['Aurora','Constellation','Sunrise','Prism','Final'].map(name => `<p class="mb-2">${name}.webp</p>`).join('\n  ')}
</div>`),
    example('Horizontal scroll area', 'Use <code>.overflow-*</code> for both axes, or insert <code>x</code> or <code>y</code> before the value. Choose auto, hidden, scroll or visible. Avoid clipping interactive controls.',
      `<div class="overflow-x-auto text-nowrap bg-primary-subtle rounded p-3" tabindex="0" role="region" aria-label="Saved prompts">
  Rewrite as a haiku · Add more depth · Make it pop · More glow · Even more glow · Revert to the original
</div>`)),

  utility('position', 'Position', 'Anchor one element to another with offsets and a centering translation.',
    example('Center on both axes', 'A relative parent establishes the containing block. Move the child’s starting corner to the center and translate it back by half its own dimensions.',
      `<div class="position-relative rounded bg-primary-subtle" style="height: 9rem">
  <img class="position-absolute top-50 start-50 translate-middle" src="${robot}" width="88" alt="Centered robot">
</div>`),
    example('Pin a counter', 'Offsets accept <code>0</code>, <code>50</code> and <code>100</code> for top, bottom, start and end. Choose <code>.translate-middle-x</code> or <code>.translate-middle-y</code> to shift one axis.',
      `<div class="position-relative d-inline-block border rounded p-3 mt-2">
  Queue
  <span class="position-absolute top-0 start-100 translate-middle badge text-bg-danger">9</span>
</div>`),
    {title:'Position modes', text:'Available values are static, relative, absolute, fixed and sticky. Sticky and fixed bars also have dedicated <a href="%ROOT%docs/helpers/position/index.html">position helpers</a>.'}),

  utility('shadows', 'Shadows', 'Give surfaces depth with soft violet shadows that match the library’s cards.',
    example('Four levels', 'Use <code>.shadow-sm</code> for a quiet edge, <code>.shadow</code> for the theme default and <code>.shadow-lg</code> for a floating panel. Remove an existing shadow with <code>.shadow-none</code>.',
      group(['shadow-none','shadow-sm','shadow','shadow-lg'].map(name =>
        `<div class="${name} bg-body-secondary p-3 rounded border">${name}</div>`), 'hstack flex-wrap gap-4 py-2')),
    example('Change the theme shadow', 'Override <code>--bs-box-shadow</code> in a subtree to tint every default shadow inside it.',
      `<div class="shadow p-4 rounded" style="--bs-box-shadow: 0 8px 24px #e244a640">Extra pink</div>`)),

  utility('sizing', 'Sizing', 'Make elements follow their parent’s dimensions or the size of the viewport.',
    example('Percentage widths', 'The width and height utilities accept 25, 50, 75, 100 and auto. A percentage height needs a parent with a definite height.',
      group([25,50,75,100].map(n => `<div class="w-${n} text-bg-primary rounded-pill py-1 text-center">${n}%</div>`), 'vstack gap-2')),
    example('Relative heights', 'Use <code>.mw-100</code> or <code>.mh-100</code> to let content shrink without forcing it to grow.',
      group([25,50,75,100].map(n => `<div class="h-${n} bg-info rounded-2 flex-fill"></div>`), 'd-flex align-items-end gap-2').replace('<div ', '<div style="height: 7rem" ')),
    {title:'Viewport sizing', text:'Use <code>.vw-100</code> and <code>.vh-100</code> for one viewport. A minimum such as <code>.min-vh-100</code> lets a section grow when more content arrives.',
      code:`<main class="min-vh-100 d-flex align-items-center justify-content-center">
  <h1>Ready when you are.</h1>
</main>`}),

  utility('spacing', 'Spacing', 'Use one numeric scale for margin, padding, flex gaps and grid gaps.',
    example('Inside and outside', 'Start with <code>m</code> for margin or <code>p</code> for padding. Leave off the side to target every edge. Use <code>x</code> and <code>y</code> for the two axes or <code>t</code>, <code>b</code>, <code>s</code>, <code>e</code> for top, bottom, start and end.',
      `<div class="bg-primary-subtle rounded p-2 p-md-4">
  <div class="text-bg-primary rounded px-3 py-2 mb-3">First prompt</div>
  <div class="text-bg-primary rounded px-3 py-2">Follow-up</div>
</div>`),
    example('Gaps and auto margins', 'Use <code>.gap-*</code> for both directions or choose row-gap and column-gap separately. Margins also support auto to distribute free space.',
      `<div class="hstack gap-2 flex-wrap">
  <span class="badge text-bg-primary">3</span> pending
  <a class="ms-auto" href="${gridUrl}">Grid guide</a>
</div>`),
    reference('Scale', 'Each family accepts responsive tiers. For example, <code>.px-lg-5</code> adds inline padding at 992px and above.',
      ['Suffix','CSS value','Example'], spacing.map((length, i) => [i, length, `<code>.p-${i}</code>`]))),

  utility('text', 'Text', 'Adjust alignment, emphasis, line height and wrapping without changing document structure.',
    example('Alignment and wrapping', 'Use start and end for direction-aware alignment. Add a breakpoint to change alignment. Wrap permits normal line breaks, nowrap preserves one line and break splits long tokens when necessary.',
      `<div class="text-start text-md-center fw-bold">Ready to publish</div>
<div class="text-end text-break">untitled_really_absolutely_final_this_time_v12.webp</div>`),
    example('Weight, size and style', 'Font sizes run from <code>.fs-1</code> to <code>.fs-6</code>. Use a heading element only for a real heading.',
      `<p class="fs-3 fw-bold mb-1">Small model, big feelings</p>
<p class="fs-6 fst-italic text-body-secondary">A field guide to autocomplete</p>
<code class="font-monospace text-uppercase">Build 07</code>`),
    reference('Text options', 'For a compact measure, pair a smaller font size with a readable line height.',
      ['Class stem','Values'],[
        ['fw','lighter, light, normal, medium, semibold, bold, bolder'],
        ['fst','italic, normal'],['lh','1, sm, base, lg'],['text','lowercase, uppercase, capitalize'],
        ['text-decoration','none, underline, line-through']
      ])),

  utility('vertical-align', 'Vertical align', 'Align inline boxes and table cells against neighboring content.',
    example('Inline images', 'Use <code>.align-middle</code> to sit an icon alongside text. Other values include baseline, top, bottom, text-top and text-bottom.',
      `<img class="align-middle" src="${sparkle}" width="32" alt=""> Fresh output
<img class="align-text-top" src="${sparkle}" width="20" alt="">`),
    example('Table cells', 'These classes control vertical alignment inside a row. In a flex or grid layout use align-items or align-self instead.',
      `<table class="table">
  <tbody>
    <tr style="height: 6rem">
      <td class="align-top">Top</td>
      <td class="align-middle">Middle</td>
      <td class="align-bottom">Bottom</td>
    </tr>
  </tbody>
</table>`)),

  utility('visibility', 'Visibility', 'Temporarily hide content while keeping the space it occupies.',
    example('A reserved slot', 'The center item with <code>.invisible</code> still takes up room. Visibility hidden also hides the content from assistive technologies.',
      group([tile('One'),'<span class="invisible">Reserved</span>',tile('Three','success')], 'd-flex justify-content-between gap-1')),
    example('Restore a child', 'Use <code>.visible</code> to restore an individual child of an invisible wrapper. To reclaim the empty space, choose <code>.d-none</code> on the element you want to remove.',
      `<div class="invisible">
  Hidden label
  <span class="visible badge text-bg-success">Result ready</span>
</div>`)),

  utility('z-index', 'Z-index', 'Choose which local element sits on top when items overlap.',
    example('Layer two images', 'Available levels are <code>.z-n1</code>, <code>.z-0</code>, <code>.z-1</code>, <code>.z-2</code> and <code>.z-3</code>. Give ordinary blocks a non-static position first.',
      `<div class="position-relative z-0 mx-auto" style="width: 10rem; height: 8rem">
  <img class="position-absolute top-0 start-0 z-2" src="${robot}" width="110" alt="Robot">
  <img class="position-absolute bottom-0 end-0 z-1" src="${sparkle}" width="85" alt="">
</div>`),
    example('Behind the content', 'Set a local context on the wrapper before giving the decorative element a negative layer. This keeps the artwork above the wrapper’s background.',
      `<div class="position-relative z-0 bg-body-secondary p-4 rounded">
  <img class="position-absolute z-n1 top-0 end-0 opacity-25" src="${sparkle}" width="60" alt="">
  <strong>Subtle but unmistakable</strong>
</div>`)),
];

export default [...layouts, ...helpers, ...utilities];
