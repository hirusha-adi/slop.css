import { breakpoints, containers, spacing, colors } from '../src/utilities.mjs';

const page = group => (slug, title, intro, ...sections) => ({group, slug, title, intro, sections});
const layout = page('layout');
const helper = page('helpers');
const utility = page('utilities');
const example = (title, text, demo) => ({title, text, demo});
const reference = (title, text, headings, rows) => ({
  title, text,
  html: `<div class="sl-table-responsive">
    <table class="sl-table sl-table-striped sl-table-sm">
      <thead><tr>${headings.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`
});

const codeList = items => items.map(item => `<code>${item}</code>`).join(', ');
const tones = codeList(colors);
const tile = (label, color = 'primary') =>
  `<div class="sl-bg-${color}-subtle sl-text-${color}-emphasis sl-rounded-3 sl-p-2 sl-text-center sl-text-break">${label}</div>`;
const cols = (classes, items) => `<div class="sl-row ${classes}">
${items.map(([span, label, color]) => `  <div class="${span}">${tile(label, color)}</div>`).join('\n')}
</div>`;
const sparkle = '%ROOT%demo/sparkle.webp';
const robot = '%ROOT%demo/robot.webp';
const gridUrl = '%ROOT%docs/layout/grid/index.html';
const spacingUrl = '%ROOT%docs/utilities/spacing/index.html';
const media = (asset, size) => `<img src="${asset}" width="${size}" height="${size}" alt="">`;
const group = (html, className = 'sl-hstack sl-flex-wrap sl-gap-2') =>
  `<div class="${className}">\n${html.map(item => '  ' + item).join('\n')}\n</div>`;

const layouts = [
  layout('breakpoints', 'Breakpoints', 'Use one layout on small screens and layer on changes as the viewport grows.',
    example('Resize the preview', 'The base styles apply at every width. At 768px the first label disappears and the second appears. The trigger is viewport width, even inside a narrow card.',
      `<span class="sl-d-md-none sl-badge sl-badge-info">Compact mode</span>
<span class="sl-d-none sl-d-md-inline-block sl-badge sl-badge-primary">Room for more gradients</span>`),
    reference('Breakpoint scale', 'Insert the tier between the utility and its value. A larger tier supersedes a smaller one for the same property.',
      ['Tier', 'Minimum width', 'Two equal columns'], [
        ['Base', '0', '<code>.sl-col-6</code>'],
        ...Object.entries(breakpoints).map(([key, px]) => [key, px + 'px', `<code>.sl-col-${key}-6</code>`]),
      ]),
    example('Change at multiple widths', 'This row holds one tile per line by default, two from the small tier, and three from the large tier.',
      cols('sl-row-cols-1 sl-row-cols-sm-2 sl-row-cols-lg-3 sl-g-2', [['sl-col', 'Prompt'], ['sl-col', 'Render', 'info'], ['sl-col', 'Export', 'success']]))),

  layout('containers', 'Containers', 'Center content, give it breathing room and choose how wide it can grow.',
    example('Constrained content', 'Wrap a row in <code>.sl-container</code>. Its half gutters absorb the negative margins on each side of the row.',
      `<div class="sl-container">
  <div class="sl-row sl-g-2">
    <div class="sl-col-8">${tile('Editor')}</div>
    <div class="sl-col-4">${tile('Tools', 'info')}</div>
  </div>
</div>`),
    example('Fluid or delayed', 'A fluid container always fills its parent. The second stays fluid until the large breakpoint, then uses the same caps as a standard container.',
      `<div class="sl-container-fluid sl-bg-primary-subtle sl-py-2 sl-rounded">Fluid toolbar</div>
<div class="sl-container-lg sl-bg-info-subtle sl-py-2 sl-rounded sl-mt-2">Centered workspace</div>`),
    reference('Width limits', 'Each responsive container starts applying caps at the tier in its name. Below 576px, all containers are fluid.',
      ['Class', 'First cap', 'First active at'],
      Object.entries(containers).map(([key, max]) => [`<code>.sl-container-${key}</code>`, max + 'px', breakpoints[key] + 'px']))),

  layout('grid', 'Grid', 'Compose twelve-column rows that wrap, stack and nest without writing a media query.',
    example('Equal widths', 'Place <code>.sl-col</code> children directly inside a <code>.sl-row</code>. Each child takes an equal share of the free space.',
      cols('sl-g-2', [['sl-col','Draft'], ['sl-col','Polish','info'], ['sl-col','Ship','success']])),
    example('Twelve units', 'A number after <code>sl-col-</code> sets the span from 1 through 12. Both columns start full width, then split into two thirds and one third at the medium tier.',
      cols('sl-g-3', [['sl-col-12 sl-col-md-8','Generated copy'], ['sl-col-12 sl-col-md-4','Sources','warning']])),
    example('Set a count on the parent', 'Use <code>.sl-row-cols-1</code> through <code>.sl-row-cols-6</code> for repeating cards. Set the suffix to <code>auto</code> to size cards to their contents.',
      cols('sl-row-cols-2 sl-row-cols-md-3 sl-g-2', ['Aurora','Nebula','Prism','Halo','Nova','Vortex'].map((name, i) => ['sl-col', name, colors[i]]))),
    example('Nest a row', 'Start a new row inside a column for a second twelve-unit layout. Nested rows reset the gutter defaults.',
      `<div class="sl-row sl-g-2">
  <div class="sl-col-4">${tile('Filters')}</div>
  <div class="sl-col-8">
    <div class="sl-row sl-g-2">
      <div class="sl-col-6">${tile('Before','info')}</div>
      <div class="sl-col-6">${tile('After','success')}</div>
    </div>
  </div>
</div>`)),

  layout('columns', 'Columns', 'Mix flexible, fixed and content-sized columns in the same row.',
    example('Fill the remaining space', 'Set a compact label to <code>.sl-col-auto</code> and let its neighbor take the rest. Use <code>.sl-align-self-center</code> to align just one child.',
      cols('sl-g-2', [['sl-col-auto sl-align-self-center','✦'], ['sl-col','Autocomplete','info']])),
    example('Leave a gap', 'Offsets add a logical starting margin in twelfths. The last tile moves two units at the medium tier and returns to zero at the extra-large tier.',
      cols('sl-g-2', [['sl-col-5','Source'], ['sl-col-5 sl-offset-md-2 sl-offset-xl-0','Output','success']])),
    example('Reorder at a breakpoint', 'Order utilities change the visual arrangement only. Keep reading and focus order meaningful in the HTML.',
      cols('sl-g-2', [['sl-col sl-order-md-last','Logs','warning'], ['sl-col','Preview']]))),

  layout('gutters', 'Gutters', 'Control the padding between adjacent columns and the spacing between wrapped rows.',
    example('One size on both axes', 'Apply the gutter to a row. Each column gets half of the horizontal gutter on each side. Paint the inner element so the gap stays visible.',
      cols('sl-row-cols-2 sl-g-3', [['sl-col','A'],['sl-col','B'],['sl-col','C'],['sl-col','D']])),
    example('Separate horizontal and vertical gaps', 'Use <code>.sl-gx-*</code> for horizontal padding and <code>.sl-gy-*</code> for vertical margins. Values 0 through 5 follow the <a href="%ROOT%docs/utilities/spacing/index.html">spacing scale</a>. Increase the outer padding to match very wide gutters.',
      cols('sl-row-cols-2 sl-gx-1 sl-gy-3 sl-gx-md-4', [['sl-col','Alpha'],['sl-col','Beta','info'],['sl-col','Gamma'],['sl-col','Delta','info']])),
    example('Flush columns', 'Use <code>.sl-g-0</code> to remove both gutters. The row then stays inside the parent without negative margins.',
      `<div class="sl-row sl-g-0 sl-rounded sl-overflow-hidden sl-text-center">
  <div class="sl-col sl-text-bg-primary sl-p-2">Prompt</div>
  <div class="sl-col sl-text-bg-info sl-p-2">Result</div>
</div>`)),

  layout('utilities', 'Layout utilities', 'Combine small display, spacing and sizing rules to arrange common interface elements.',
    example('Responsive toolbar', 'Show a column of actions first. At medium widths switch to a horizontal bar with the link at the far end.',
      `<div class="sl-d-flex sl-flex-column sl-flex-md-row sl-align-items-md-center sl-gap-2">
  <strong>✦ Workspace</strong>
  <a class="sl-btn sl-btn-primary sl-ms-md-auto" href="${gridUrl}">Open grid guide</a>
</div>`),
    example('Centered panel', 'Auto inline margins split the remaining space. A percentage width follows the parent.',
      `<div class="sl-w-75 sl-mx-auto sl-p-3 sl-text-center sl-bg-primary-subtle sl-rounded">
  You have reached the center of the internet.
</div>`),
    example('Pin a corner', 'A positioned parent gives its absolute child a local coordinate system.',
      `<div class="sl-position-relative sl-pt-3 sl-pe-3">
  ${tile('Latest build')}
  <span class="sl-badge sl-badge-success sl-position-absolute sl-top-0 sl-end-0">New</span>
</div>`)),

  layout('z-index', 'Z-index', 'Keep small overlaps local and reserve larger stacking levels for navigation and overlays.',
    example('Local stacking context', 'The parent starts a context with <code>.sl-z-0</code>. Even the highest child stays within it. Switch the numbers to bring a different tile forward.',
      `<div class="sl-position-relative sl-z-0" style="height: 6rem">
  <div class="sl-position-absolute sl-z-2 sl-top-0 sl-start-0 sl-w-75 sl-text-bg-primary sl-rounded sl-p-3">Front layer</div>
  <div class="sl-position-absolute sl-z-1 sl-bottom-0 sl-end-0 sl-w-75 sl-text-bg-info sl-text-end sl-rounded sl-p-3">Back layer</div>
</div>`),
    reference('Layer scale', 'Use local levels for positioned, grid or flex children. Modal dialogs in the browser top layer sit above ordinary stacking contexts.',
      ['Context','Level'], [
        ['Local utility scale','−1 through 3'],['Dropdowns','1000'],['Sticky helpers','1020'],['Fixed helpers','1030']
      ])),

  layout('css-grid', 'CSS Grid', 'Place panels on explicit tracks with a second grid based on native CSS Grid.',
    example('Spans and start lines', 'A <code>.sl-grid</code> has twelve equal tracks and a 1.5rem gap. Set each span with <code>.sl-g-col-1</code> through <code>.sl-g-col-12</code>. Start classes choose a grid line independent of the span.',
      `<div class="sl-grid sl-gap-2">
  <div class="sl-g-col-12 sl-g-col-md-7">${tile('Timeline')}</div>
  <div class="sl-g-col-12 sl-g-start-md-9 sl-g-col-md-4">${tile('Notes','info')}</div>
</div>`),
    example('Choose a track count', 'Override <code>--sl-columns</code>, <code>--sl-rows</code> or <code>--sl-gap</code> on a grid. Each unassigned child fills one track. These properties inherit into nested grids.',
      `<div class="sl-grid" style="--sl-columns: 3; --sl-gap: .5rem">
  <div class="sl-g-col-2">${tile('Wide')}</div>
  ${tile('One','success')}
  ${tile('Two','info')}
  <div class="sl-g-col-2">${tile('Wide')}</div>
</div>`)),
];

const helpers = [
  helper('clearfix', 'Clearfix', 'Keep a wrapper tall enough for its floated children.',
    example('Two floated labels', 'Place <code>.sl-clearfix</code> on the parent. Its generated block clears both sides, even when every child floats.',
      `<div class="sl-clearfix sl-p-3 sl-border sl-rounded">
  <span class="sl-float-start sl-badge sl-badge-primary">Draft</span>
  <span class="sl-float-end sl-badge sl-badge-success">Synced</span>
</div>`),
    example('End the wrap', 'Use a separate clearing wrapper when the next paragraph needs a fresh line under an image.',
      `<div class="sl-clearfix">
  <img class="sl-float-start sl-me-3" src="${robot}" width="76" alt="">
  <strong>Chat assistant</strong>
</div>
<p class="sl-mb-0">This caption starts below the assistant.</p>`)),

  helper('color-background', 'Color and background', 'Pick a background and its matching foreground color with one class.',
    example('Paired colors', `Use <code>.sl-text-bg-*</code> with ${tones}. Each pair uses the theme’s <code>--sl-on-*</code> foreground token.`,
      group(colors.map(name => `<span class="sl-text-bg-${name} sl-rounded-pill sl-px-3 sl-py-1">${name}</span>`))),
    example('Highlight a notice', 'Include the outcome in words. If you change the background token, also check contrast against its foreground.',
      `<div class="sl-text-bg-warning sl-rounded sl-p-3">
  <strong>Only two prompts left.</strong> Use them wisely.
</div>`)),

  helper('colored-links', 'Colored links', 'Give links a theme color that adapts to hover, focus and dark mode.',
    example('Semantic choices', 'Use <code>.sl-link-*</code> with a theme color or <code>body-emphasis</code>. The underline keeps links recognizable without relying on hue.',
      group([...colors, 'body-emphasis'].map(name => `<a class="sl-link-${name}" href="${gridUrl}">${name}</a>`), 'sl-hstack sl-gap-3 sl-flex-wrap')),
    example('Adjust the underline', 'Combine a colored link with underline opacity utilities to make the line stronger on hover.',
      `<a class="sl-link-success sl-link-offset-2 sl-link-underline-opacity-25 sl-link-underline-opacity-100-hover" href="${spacingUrl}">Review spacing</a>`)),

  helper('focus-ring', 'Focus ring', 'Show keyboard users exactly where their next action will land.',
    example('Tab through the links', 'The ring draws an outline with a soft halo on focus. Add <code>.sl-focus-ring-*</code> to change its color while retaining the outline.',
      group([
        `<a class="sl-focus-ring sl-rounded-1" href="${gridUrl}">Grid</a>`,
        `<a class="sl-focus-ring sl-focus-ring-success sl-rounded-1" href="${spacingUrl}">Spacing</a>`
      ], 'sl-hstack sl-gap-4')),
    example('Use a custom color', 'Override <code>--sl-ring</code> on a single target. Check that both the text and the outline stand out against the surrounding surface.',
      `<a class="sl-focus-ring sl-rounded-2" style="--sl-ring: var(--sl-pink)" href="${gridUrl}">Explore layouts</a>`)),

  helper('icon-link', 'Icon link', 'Align an icon and a link label without adjusting the line height by hand.',
    example('Leading icon', 'Place a direct <code>img</code>, <code>svg</code> or <code>.sl-icon</code> inside the link. Give decorative images empty alt text.',
      `<a class="sl-icon-link" href="${gridUrl}">
  <img src="${sparkle}" alt=""> Build a grid
</a>`),
    example('Trailing motion', 'Add <code>.sl-icon-link-hover</code> to move the icon on hover or keyboard focus. The direction follows the writing direction.',
      `<a class="sl-icon-link sl-icon-link-hover" href="${spacingUrl}">
  Spacing guide <span class="sl-icon" aria-hidden="true">→</span>
</a>`)),

  helper('position', 'Position', 'Keep important navigation within reach as the page scrolls.',
    example('Sticky header', 'Use <code>.sl-sticky-top</code> or <code>.sl-sticky-bottom</code> in a scrolling area. A sticky element stops at the end of its parent. Scroll this list to see the pinned title.',
      `<div class="sl-overflow-auto sl-rounded-3 sl-border" tabindex="0" role="region" aria-label="Prompt history" style="height: 9rem">
  <div class="sl-sticky-top sl-text-bg-primary sl-p-2">Prompt history</div>
  <ol class="sl-my-2 sl-lh-lg">
    <li>Make the logo bigger.</li>
    <li>Make it a bit smaller.</li>
    <li>Move it left.</li>
    <li>Actually, center it.</li>
    <li>Restore version one.</li>
  </ol>
</div>`),
    {title:'Viewport edges', text:'Use <code>.sl-fixed-top</code> or <code>.sl-fixed-bottom</code> for a full-width viewport bar. Reserve space in your page to keep the bar from covering content. Sticky helpers also accept breakpoints, such as <code>.sl-sticky-lg-top</code>.',
      code:`<footer class="sl-fixed-bottom sl-text-bg-dark sl-p-3">All changes saved</footer>`}),

  helper('ratio', 'Ratio', 'Reserve a predictable space for a video, image or app preview before it loads.',
    example('Wide preview', 'Put one child inside <code>.sl-ratio</code>. The default is a square. Standard modifiers are <code>1x1</code>, <code>4x3</code>, <code>16x9</code> and <code>21x9</code>.',
      `<div class="sl-ratio sl-ratio-16x9 sl-rounded sl-bg-primary-subtle sl-overflow-hidden">
  <img class="sl-object-fit-contain sl-p-3" src="${robot}" alt="Smiling robot">
</div>`),
    example('A custom frame', 'Use CSS width divided by height in <code>--sl-ratio</code>. The child fills the frame, so set an object fit on media.',
      `<div class="sl-ratio sl-bg-info-subtle sl-rounded" style="--sl-ratio: 3 / 1">
  <img class="sl-object-fit-contain" src="${sparkle}" alt="Purple star">
</div>`)),

  helper('stacks', 'Stacks', 'Arrange a short run of elements in a row or column with consistent gaps.',
    example('Horizontal stack', 'A horizontal stack centers items vertically. Use <code>.sl-ms-auto</code> to send the last item to the opposite edge. Allow wrapping for longer labels.',
      group([media(robot,40),'<strong>Slop bot</strong>', '<span class="sl-badge sl-badge-success sl-ms-auto">Online</span>'])),
    example('Vertical stack', 'A vertical stack stretches children across its width. Add <code>.sl-gap-*</code> to space children without margin rules.',
      group([tile('Read the brief'),tile('Generate a gradient','info'),tile('Add another gradient','danger')], 'sl-vstack sl-gap-2'))),

  helper('stretched-link', 'Stretched link', 'Turn a complete tile into a clickable target for a single link.',
    example('Open a guide', 'A transparent pseudo-element extends the link to the nearest positioned ancestor. Keep only one interactive element in that area.',
      `<article class="sl-position-relative sl-bg-primary-subtle sl-rounded sl-p-4">
  <h3 class="sl-h5"><a class="sl-stretched-link" href="${gridUrl}">Twelve-column grid</a></h3>
  <p class="sl-mb-0">Select any part of this panel to open the guide.</p>
</article>`),
    example('Limit the hit area', 'Position an inner wrapper to keep adjacent content selectable. An ancestor with a transform can also establish the containing block.',
      `<div class="sl-vstack sl-gap-2">
  <div class="sl-position-relative sl-p-3 sl-border sl-rounded">
    <a class="sl-stretched-link" href="${spacingUrl}">Spacing scale</a>
  </div>
  <small>The release note stays outside the link.</small>
</div>`)),

  helper('text-truncation', 'Text truncation', 'Trim a long label to one line with an ellipsis while keeping the full text in the document.',
    example('Constrain the width', 'Apply <code>.sl-text-truncate</code> to a block with a width limit. For inline text, add <code>.sl-d-inline-block</code>.',
      `<span class="sl-d-inline-block sl-text-truncate" style="max-width: 14ch">final-final-approved-v42.svg</span>`),
    example('Keep a trailing badge', 'A flex child with <code>min-width: 0</code> can shrink. Keep the badge at its natural width with <code>.sl-flex-shrink-0</code>.',
      `<div class="sl-hstack sl-gap-3" style="max-width: 20rem">
  <span class="sl-text-truncate" style="min-width: 0">The most revolutionary dashboard in the universe</span>
  <span class="sl-badge sl-badge-info sl-flex-shrink-0">Draft</span>
</div>`)),

  helper('vertical-rule', 'Vertical rule', 'Separate related items in a horizontal stack with a subtle vertical line.',
    example('Separate two labels', 'The divider stretches to match the stack height and uses the current text color. Hide decorative lines from assistive technologies.',
      group(['<strong>Exports</strong>', '<span class="sl-vr" aria-hidden="true"></span>', '12 today'])),
    example('Tint the divider', 'Use text color and opacity utilities to make the line more prominent.',
      group([media(sparkle,48),'<span aria-hidden="true" class="sl-vr sl-text-primary sl-opacity-75"></span>','<span>AI assisted</span>']))),

  helper('visually-hidden', 'Visually hidden', 'Provide screen readers with a little more context than the visible label.',
    example('Explain an icon', 'A visually hidden span contributes to the accessible name. Use a visible label for essential instructions.',
      `<a href="${gridUrl}" class="sl-btn sl-btn-primary">
  <span aria-hidden="true">✦</span>
  <span class="sl-visually-hidden">Read the grid guide</span>
</a>`),
    example('Reveal on keyboard focus', 'Tab into this example to reveal a skip link. The focusable variation also works on a wrapper around several links.',
      `<a class="sl-visually-hidden-focusable" href="#preview-target">Skip to summary</a>
<div class="sl-p-3 sl-bg-primary-subtle sl-rounded">Prompt preview</div>
<p id="preview-target" tabindex="-1" class="sl-mt-2 sl-mb-0">Summary of changes</p>`)),
];

export default [...layouts, ...helpers];
