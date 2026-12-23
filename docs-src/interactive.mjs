// Every preview is a copyable, standalone example with unique control IDs.
const pages = [];
const add = (slug, title, intro, ...sections) => pages.push({ group: 'components', slug, title, intro, sections });
const sample = (title, text, demo) => ({ title, text, demo });
const script = (title, text, code) => ({ title, text, code, lang: 'js' });
const controls = html => `<div class="d-flex gap-2 flex-wrap align-items-center">
${html}
</div>`;
const link = (slug, text) => `<a href="%ROOT%docs/components/${slug}/index.html">${text}</a>`;
const api = '<a href="%ROOT%docs/getting-started/javascript/index.html">slop.js</a>';
const close = type => `<button type="button" class="btn-close" data-bs-dismiss="${type}" aria-label="Close"></button>`;
const toggle = (type, id, label, variant = 'primary') =>
  `<button type="button" class="btn btn-${variant}" data-bs-toggle="${type}" data-bs-target="#${id}">${label}</button>`;

function accordion(id, flush = false) {
  const items = flush
    ? [['Basic membership', 'One complimentary gradient a month.'], ['Premium membership', 'Includes unlimited fake loading screens.']]
    : [['Where are my credits?', 'Look for the little number beside the sparkle icon.'], ['Can my team share them?', 'Yes. Invite a teammate in workspace settings.'], ['Do they roll over?', 'Unused credits expire when the next billing cycle starts.']];
  return `<div class="accordion${flush ? ' accordion-flush' : ''}" id="${id}">
${items.map(([title, text], i) => {
    const active = i === 0 && !flush;
    return `  <div class="accordion-item">
    <h3 class="accordion-header">
      <button type="button" class="accordion-button${active ? '' : ' collapsed'}"
        data-bs-toggle="collapse" data-bs-target="#${id}-${i}"
        aria-expanded="${active}" aria-controls="${id}-${i}">${title}</button>
    </h3>
    <div id="${id}-${i}" class="accordion-collapse collapse${active ? ' show' : ''}"${flush ? '' : ` data-bs-parent="#${id}"`}>
      <div class="accordion-body">${text}</div>
    </div>
  </div>`;
  }).join('\n')}
</div>`;
}

add('accordion', 'Accordion',
  'Break a long page into questions readers can expand one at a time.',
  sample('One panel at a time', 'Point each button at a unique collapse panel. A shared <code>data-bs-parent</code> closes the previous answer. Start an answer open with <code>.show</code> and set its button’s <code>aria-expanded</code> to true.',
    accordion('credit-faq')),
  sample('Flush and independent', 'Use <code>.accordion-flush</code> inside a card or sidebar to remove the outer shell. Omit the parent attribute so several answers can stay open together.',
    accordion('membership', true)),
  script('Open a specific answer', `The ${link('collapse', 'collapse controller')} updates all buttons targeting the same panel. Listen for <code>sl:shown</code> when you need its final height.`,
`const answer = document.querySelector('#credit-faq-1')
answer.addEventListener('sl:shown', () => answer.scrollIntoView({ block: 'nearest' }))
Slop.show(answer)`));

add('collapse', 'Collapse',
  'Reveal supporting content in place without moving to a new screen.',
  sample('Vertical disclosure', 'Use a button with <code>data-bs-target</code> or a link with a fragment. Place padding on an inner element so the outer wrapper can animate to zero height.',
`<button type="button" class="btn btn-primary" data-bs-toggle="collapse"
  data-bs-target="#fine-print" aria-controls="fine-print" aria-expanded="false">
  Read the fine print
</button>
<div class="collapse" id="fine-print">
  <div class="card card-body mt-3">Each regeneration may produce even more purple.</div>
</div>`),
  sample('Horizontal disclosure', 'Add <code>.collapse-horizontal</code> to animate the width. Give the inner panel a stable width and allow enough vertical space for the longest line.',
`<a class="btn btn-outline-primary" data-bs-toggle="collapse" href="#palette-notes"
  role="button" aria-controls="palette-notes" aria-expanded="false">Palette notes</a>
<div class="collapse collapse-horizontal" id="palette-notes">
  <div class="p-3" style="width:16rem">Eight shades of lavender and one very brave lime.</div>
</div>`),
  sample('Several targets', 'A shared selector can match several panels. List the individual IDs in <code>aria-controls</code> to preserve their accessible relationship.',
`<button type="button" class="btn btn-primary" data-bs-toggle="collapse"
  data-bs-target=".release-note" aria-controls="added removed" aria-expanded="false">
  Toggle all notes
</button>
<div class="release-note collapse" id="added"><p class="pt-3">Added three sparkles.</p></div>
<div class="release-note collapse" id="removed"><p>Removed all restraint.</p></div>`),
  script('Control from JavaScript', `With ${api}, pass the panel or its selector to <code>show</code>, <code>hide</code> or <code>toggle</code>. Users who prefer reduced motion get the same state change immediately.`, "Slop.toggle('#fine-print')"));

const dropItems = `    <a class="dropdown-item" href="%ROOT%docs/components/buttons/index.html">Buttons</a>
    <a class="dropdown-item" href="%ROOT%docs/components/card/index.html">Cards</a>`;
function drop(label, direction) {
  return `  <div class="${direction}">
    <button type="button" class="btn btn-outline-primary dropdown-toggle"
      data-bs-toggle="dropdown" aria-expanded="false">${label}</button>
    <div class="dropdown-menu">
${dropItems}
    </div>
  </div>`;
}
add('dropdowns', 'Dropdowns',
  'Give a button a compact menu of links, actions or form fields.',
  sample('Basic menu', 'Group the trigger and menu inside a positioned wrapper. Open the menu, use the arrow keys to move between items, then press Escape to return to the trigger.',
`<div class="dropdown">
  <button type="button" class="btn btn-primary dropdown-toggle"
    data-bs-toggle="dropdown" aria-expanded="false">Explore components</button>
  <div class="dropdown-menu">
    <h3 class="dropdown-header">Building blocks</h3>
${dropItems}
    <hr class="dropdown-divider">
    <a class="dropdown-item" href="%ROOT%docs/components/index.html">All components</a>
    <button type="button" class="dropdown-item" disabled>Generate a new one</button>
  </div>
</div>`),
  sample('Split actions', 'Use a button group to keep the primary action separate from the arrow. Add an accessible name to the icon-only control. This menu aligns to the end and uses a local dark theme.',
`<div class="btn-group">
  <a class="btn btn-primary" href="%ROOT%slop.css" download>Download CSS</a>
  <button type="button" class="btn btn-primary dropdown-toggle dropdown-toggle-split"
    data-bs-toggle="dropdown" aria-expanded="false" aria-label="More downloads"></button>
  <div class="dropdown-menu dropdown-menu-end" data-bs-theme="dark">
    <a class="dropdown-item" href="%ROOT%slop.js" download>Download JS</a>
    <a class="dropdown-item" href="%ROOT%slop-icons.svg" download>Download icons</a>
  </div>
</div>`),
  sample('Placement', 'Choose the side on the parent. Logical start and end follow the reading direction. For responsive alignment use classes such as <code>.dropdown-menu-md-end</code>. The menu shifts back inside the viewport when space runs out.',
    controls([['Up', 'dropup'], ['Start', 'dropstart'], ['End', 'dropend'], ['Center', 'dropdown-center'], ['Up center', 'dropup-center']].map(pair => drop(...pair)).join('\n'))),
  sample('Auto close', 'Set <code>data-bs-auto-close="outside"</code> for menus with checkboxes. Use <code>inside</code> for item selection only, or <code>false</code> to close from the trigger or Escape.',
`<div class="dropdown">
  <button type="button" class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown"
    data-bs-auto-close="outside" aria-expanded="false">Visible layers</button>
  <div class="dropdown-menu p-3">
    <label class="form-check">
      <input class="form-check-input" type="checkbox" checked> Glass
    </label>
    <label class="form-check">
      <input class="form-check-input" type="checkbox"> Confetti
    </label>
  </div>
</div>`));

function tabs(id, classes) {
  const items = [['Prompt', 'Write a launch announcement in three words.'], ['Output', 'We added gradients.'], ['Usage', '3 words · 17 unnecessary sparkles']];
  return `<div class="nav ${classes}" role="tablist" aria-label="Generation details">
${items.map(([title], i) => `  <button type="button" class="nav-link${i ? '' : ' active'}" id="${id}-tab-${i}"
    role="tab" data-bs-toggle="tab" data-bs-target="#${id}-${i}"
    aria-selected="${!i}" aria-controls="${id}-${i}">${title}</button>`).join('\n')}
</div>
<div class="tab-content pt-3">
${items.map(([, text], i) => `  <div class="tab-pane fade${i ? '' : ' show active'}" id="${id}-${i}"
    role="tabpanel" tabindex="0" aria-labelledby="${id}-tab-${i}">${text}</div>`).join('\n')}
</div>`;
}
add('navs-tabs', 'Navs & tabs',
  'Use links to move between pages and tabs to switch content inside the same page.',
  sample('Navigation links', 'Mark the current destination with <code>aria-current="page"</code>. Align with flex utilities, use <code>.flex-column</code> for vertical navigation or <code>.nav-underline</code> for a lighter active state.',
`<nav class="nav nav-underline" aria-label="Components">
  <a class="nav-link active" href="%ROOT%docs/components/navs-tabs/index.html" aria-current="page">Navs</a>
  <a class="nav-link" href="%ROOT%docs/components/navbar/index.html">Navbar</a>
  <a class="nav-link" href="%ROOT%docs/components/dropdowns/index.html">Dropdowns</a>
</nav>`),
  sample('Interactive tabs', 'Connect each tab to a panel. Give the starting tab and panel <code>.active</code>. The controller manages selection and tab order. Try Arrow keys, Home and End.', tabs('prompt', 'nav-tabs')),
  sample('Pills and sizing', 'Add <code>.nav-fill</code> to grow links in proportion to their labels or <code>.nav-justified</code> to give them equal room.', tabs('pill', 'nav-pills nav-fill')),
  script('Select a tab', 'Pass the tab button to the controller. The <code>sl:shown</code> event fires on the newly selected tab.', "Slop.show('#prompt-tab-1')"));

const barLinks = `    <a class="nav-link" href="%ROOT%docs/index.html">Docs</a>
    <a class="nav-link" href="%ROOT%examples/index.html">Examples</a>`;
add('navbar', 'Navbar',
  'Combine branding, links and a responsive menu in a single glass navigation bar.',
  sample('Responsive header', `Resize the viewport below 992px to see the menu collapse. The toggler uses the ${link('collapse', 'collapse')} data API. Swap <code>lg</code> for <code>sm</code>, <code>md</code>, <code>xl</code> or <code>xxl</code> to change the breakpoint.`,
`<nav class="navbar navbar-expand-lg" aria-label="Workspace">
  <a class="navbar-brand" href="%ROOT%index.html">
    <img src="%ROOT%demo/logo.svg" alt="" width="24" height="24"> Slop
  </a>
  <button type="button" class="navbar-toggler" data-bs-toggle="collapse"
    data-bs-target="#workspace-links" aria-expanded="false"
    aria-controls="workspace-links" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="workspace-links">
    <div class="navbar-nav">
${barLinks}
    </div>
    <span class="navbar-text ms-lg-auto">Free plan</span>
  </div>
</nav>`),
  sample('Always expanded', 'Use <code>.navbar-expand</code> without a suffix to keep the links visible. Apply <code>data-bs-theme</code> to theme a single bar. Use <code>.sticky-top</code> or <code>.fixed-bottom</code> for viewport placement.',
`<nav class="navbar navbar-expand" data-bs-theme="dark" aria-label="Resources">
  <div class="navbar-nav">
${barLinks}
  </div>
  <a class="btn btn-primary btn-sm" href="%ROOT%slop.css" download>Download</a>
</nav>`),
  sample('Drawer navigation', 'Use an offcanvas toggle when the menu needs more space. Put the drawer outside the navbar so it can cover the viewport.',
`<nav class="navbar" aria-label="Project">
  <a class="navbar-brand" href="%ROOT%index.html">✦ Slop Studio</a>
  <button type="button" class="navbar-toggler" data-bs-toggle="offcanvas"
    data-bs-target="#drawer-links" aria-controls="drawer-links" aria-label="Open navigation"></button>
</nav>
<div class="offcanvas offcanvas-end" tabindex="-1" id="drawer-links" aria-labelledby="drawer-heading">
  <div class="offcanvas-header">
    <h3 id="drawer-heading">Resources</h3>
    ${close('offcanvas')}
  </div>
  <div class="offcanvas-body">
    <nav class="navbar-nav">
${barLinks}
    </nav>
  </div>
</div>`));

export default pages;
