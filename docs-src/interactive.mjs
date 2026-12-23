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

function modal(id, label, title, body, size = '', options = '') {
  return `${toggle('modal', id, label)}
<div class="modal fade" tabindex="-1" id="${id}" aria-labelledby="${id}-title" aria-hidden="true"${options}>
  <div class="modal-dialog modal-dialog-centered${size ? ' ' + size : ''}">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title" id="${id}-title">${title}</h3>
        ${close('modal')}
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Got it</button>
      </div>
    </div>
  </div>
</div>`;
}

add('modal', 'Modal',
  'Ask a focused question or present information that needs the reader’s full attention.',
  sample('Centered dialog', 'Connect a trigger to the outer modal. Label it with the title ID and include a visible dismissal control. Tab stays in the dialog and Escape closes it. Keep dialogs outside containers that clip or transform their children.',
    modal('invoice', 'View invoice', 'Invoice for April', '12,450 gradients × $0.00 = <strong>$0.00</strong>')),
  sample('Static backdrop', 'Keep the modal open when a visitor clicks outside it with <code>data-bs-backdrop="static"</code>. The close button and Escape still work. Set <code>data-bs-keyboard="false"</code> only if the workflow requires it.',
    modal('static-prompt', 'Read policy', 'Fair use', 'Please leave at least one sparkle for the next person.', 'modal-sm', ' data-bs-backdrop="static"')),
  sample('Scrolling and sizes', 'The scrollable variant keeps the header and controls in place. Use <code>.modal-sm</code>, <code>.modal-lg</code>, <code>.modal-xl</code> or <code>.modal-xxl</code> for width. Use <code>.modal-fullscreen</code> for all screens or add a suffix such as <code>-md-down</code>.',
    modal('review', 'Review release notes', 'What changed?', `<ol>
        <li>Replaced the old purple with a more innovative purple.</li>
        <li>Added a second call to action.</li>
        <li>Gave the call to action a glow so it looks actionable.</li>
        <li>Added a progress bar to the glow.</li>
      </ol>`, 'modal-lg modal-dialog-scrollable modal-fullscreen-md-down')),
  sample('Native dialog', `When using ${api}, a native <code>dialog</code> element can replace the two inner wrappers. The browser handles focus and the top layer. Keep the previous structure when retaining the Bootstrap bundle.`,
`${toggle('modal', 'native-preview', 'Preview theme', 'outline-primary')}
<dialog class="modal" id="native-preview" aria-labelledby="native-preview-title">
  <div class="modal-header">
    <h3 id="native-preview-title">Theme preview</h3>
    ${close('modal')}
  </div>
  <div class="modal-body sl-aurora">A tasteful amount of pink.</div>
</dialog>`),
  script('Programmatic control', 'Pass the outer element or its selector. The opener is available as <code>event.detail.trigger</code> for clicks from the data API. You can prevent <code>sl:hide</code> to guard unsaved changes.',
`const dialog = document.querySelector('#invoice')
dialog.addEventListener('sl:shown', event => console.log(event.detail.trigger))
Slop.show(dialog)`));

function drawer(id, edge, label, options = '', classes = 'offcanvas') {
  return `${toggle('offcanvas', id, label)}
<div class="${classes} offcanvas-${edge}" tabindex="-1" id="${id}" aria-labelledby="${id}-title"${options}>
  <div class="offcanvas-header">
    <h3 class="offcanvas-title" id="${id}-title">Saved prompts</h3>
    ${close('offcanvas')}
  </div>
  <div class="offcanvas-body">
    <p>Make my spreadsheet look like a unicorn designed it.</p>
    <p>Turn this meeting transcript into a three-word poem.</p>
  </div>
</div>`;
}
add('offcanvas', 'Offcanvas',
  'Slide a menu, filter panel or collection into view from any edge.',
  sample('Side panel', 'Choose <code>.offcanvas-start</code> or <code>.offcanvas-end</code> for a vertical drawer. These follow the reading direction. Set <code>--bs-offcanvas-width</code> on the panel to change its width.',
    drawer('library-drawer', 'end', 'Open prompt library')),
  sample('Top and bottom', 'Use <code>.offcanvas-top</code> or <code>.offcanvas-bottom</code> with <code>--bs-offcanvas-height</code>. A static backdrop ignores outside clicks, while Escape and the close control remain available.',
    drawer('shelf', 'bottom', 'Open bottom sheet', ' data-bs-backdrop="static" style="--bs-offcanvas-height:16rem"')),
  sample('Responsive sidebar', 'A responsive variant such as <code>.offcanvas-lg</code> displays the content inline from the chosen breakpoint up. Hide its trigger at the same breakpoint. Resize the viewport to see the change.',
    drawer('prompt-sidebar', 'start', 'Show sidebar', '', 'offcanvas-lg').replace('btn btn-primary', 'btn btn-primary d-lg-none')),
  sample('Keep the page scrollable', 'For supplemental information use <code>data-bs-scroll="true"</code> and disable the backdrop. Keep a labeled close button within easy reach.',
    drawer('reading-list', 'start', 'View suggestions', ' data-bs-scroll="true" data-bs-backdrop="false"')));

function hints(type) {
  const sides = ['top', 'right', 'bottom', 'left'];
  return controls(sides.map((placement, i) => {
    const title = ['One extra star', 'Two gradients', 'Three shadows', 'Four badges'][i];
    return `  <button type="button" class="btn btn-outline-primary"
    data-bs-toggle="${type}" data-bs-placement="${placement}"
    data-bs-title="${title}"${type === 'popover' ? ' data-bs-content="Included in your plan."' : ''}>${placement[0].toUpperCase() + placement.slice(1)}</button>`;
  }).join('\n'));
}
add('popovers', 'Popovers',
  'Attach a small explanation to a control without sending readers away from their task.',
  sample('Click for context', `Add a short title and description to a button. Click again, click elsewhere or press Escape to dismiss it with ${api}. Both fields are treated as plain text. With Bootstrap JavaScript, initialize its Popover plugin instead.`,
`<button type="button" class="btn btn-primary" data-bs-toggle="popover"
  data-bs-title="What is a credit?"
  data-bs-content="A credit buys one more rewrite of a perfectly good sentence.">
  Explain credits
</button>`),
  sample('Directions', 'A placement is a preference. Slop flips the panel or shifts it inward near the viewport edges. Keep links and other focusable content in a modal or disclosure.', hints('popover')),
  sample('Dismiss on blur', 'Use a focus trigger to show the explanation only while the control is focused. Tab to the next control to close it.',
`<button type="button" class="btn btn-outline-primary" data-bs-toggle="popover"
  data-bs-trigger="focus" data-bs-placement="bottom"
  data-bs-content="Your free tier renews next month.">Check renewal</button>`),
  script('Open from code', 'Target the original button. Slop links the generated text with <code>aria-describedby</code> and restores existing description IDs on dismissal.',
`const trigger = document.querySelector('[data-bs-toggle="popover"]')
Slop.show(trigger)`));

add('tooltips', 'Tooltips',
  'Show a short hint when a visitor points at a control or moves focus to it.',
  sample('Hover and focus', `Use a meaningful button label and reserve the tooltip for additional information. ${api} handles triggers on the page, including controls inserted later. If keeping the Bootstrap bundle, initialize its Tooltip plugin on those controls.`,
`<a class="btn btn-primary" href="%ROOT%docs/components/index.html"
  data-bs-toggle="tooltip" data-bs-title="See every component on one page">
  Browse components
</a>`),
  sample('Placement', 'Choose <code>top</code>, <code>right</code>, <code>bottom</code> or <code>left</code>. The default position is above the control. Press Escape to dismiss the hint without moving focus.', hints('tooltip')),
  sample('Disabled buttons', 'Disabled controls cannot receive focus. Put the explanation on a focusable wrapper with an accessible label and make the reason available in the surrounding content.',
`<span class="d-inline-block" tabindex="0" aria-label="Export limit reached"
  data-bs-toggle="tooltip" data-bs-title="Try again next month">
  <button type="button" class="btn btn-secondary pe-none" disabled>Export</button>
</span>
<small class="text-body-secondary">Monthly limit reached</small>`),
  { title: 'Custom appearance', text: 'Set <code>data-bs-custom-class="unicorn-hint"</code> on a trigger and style that class in a later stylesheet. The arrow inherits the bubble’s background.', lang: 'css', code:
`.tooltip.unicorn-hint {
  background: #5424bb;
  color: white;
}` });

add('toasts', 'Toasts',
  'Acknowledge a completed action without interrupting the next one.',
  sample('Show a notification', `Use <code>data-bs-toggle="toast"</code> with ${api} to show a toast. Keep the live region in the DOM before triggering it. Notifications hide after five seconds by default. Hovering or focusing pauses dismissal.`,
`${toggle('toast', 'saved-notice', 'Show notification')}
<div class="toast-container position-fixed bottom-0 end-0 p-3" aria-live="polite" aria-atomic="true">
  <div id="saved-notice" class="toast" role="status" data-bs-delay="4000">
    <div class="toast-header">
      <strong>✦ Draft saved</strong>
      <small>Just now</small>
      ${close('toast')}
    </div>
    <div class="toast-body">One more gradient safely tucked away.</div>
  </div>
</div>`),
  sample('Stacked messages', 'Use a container for multiple independent messages. Add <code>.show</code> for a visible initial state. For persistent messages, disable automatic dismissal and provide a close button.',
`<div class="toast-container" aria-live="polite">
  <div class="toast show" data-bs-autohide="false" role="status">
    <div class="toast-header"><strong>Workspace updated</strong> ${close('toast')}</div>
    <div class="toast-body">Your new theme is ready.</div>
  </div>
  <div class="toast show" data-bs-autohide="false" role="status">
    <div class="toast-body d-flex align-items-center justify-content-between gap-2">
      All systems sparkling ${close('toast')}
    </div>
  </div>
</div>`),
  script('Repeat a toast', 'Calling <code>Slop.show</code> again restarts the timer. Use <code>Slop.hide</code> for immediate dismissal. With Bootstrap JavaScript, use its Toast instance instead.',
`const saved = document.querySelector('#saved-notice')
saved.querySelector('.toast-body').textContent = 'New palette saved.'
Slop.show(saved)`));

function slider(id, fade) {
  const images = [
    ['robot', 'Meet the intern', 'Answers in bullet points.', 'primary'],
    ['sparkle', 'Meet the designer', 'Has a favorite gradient.', 'dark']
  ];
  return `<div class="carousel slide${fade ? ' carousel-fade' : ''}" id="${id}"
  role="region" aria-label="Studio tour" tabindex="0">
  <div class="carousel-indicators">
${images.map(([,title],i) => `    <button type="button"${i ? '' : ' class="active" aria-current="true"'} data-bs-target="#${id}"
      data-bs-slide-to="${i}" aria-label="${title}"></button>`).join('\n')}
  </div>
  <div class="carousel-inner">
${images.map(([img,title,text,bg],i) => `    <div class="carousel-item text-bg-${bg} text-center${i ? '' : ' active'}">
      <div class="py-4" style="min-height:19rem">
        <img src="%ROOT%demo/${img}.webp" alt="" width="116" height="116">
      </div>
      <div class="carousel-caption">
        <h3 class="h5">${title}</h3>
        <p class="mb-0">${text}</p>
      </div>
    </div>`).join('\n')}
  </div>
  <button type="button" class="carousel-control-prev" data-bs-target="#${id}" data-bs-slide="prev" aria-label="Previous">
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button type="button" class="carousel-control-next" data-bs-target="#${id}" data-bs-slide="next" aria-label="Next">
    <span class="carousel-control-next-icon"></span>
  </button>
</div>`;
}
add('carousel', 'Carousel',
  'Show one slide at a time with arrow controls, indicators, keyboard input and touch swipes.',
  sample('Slides and captions', 'Give one slide <code>.active</code>. Number indicators from zero and label each control for screen readers. Use equal-height content to prevent page jumps. Focus the carousel and press the left or right arrow key.',
    slider('studio-tour', false)),
  sample('Crossfade', 'Use <code>.carousel-fade</code> for a dissolve instead of lateral movement. For pale slides use <code>.carousel-dark</code> to darken captions and indicators.', slider('studio-fade', true)),
  script('Movement and timing', 'Use <code>prev</code>, <code>next</code> or a zero-based slide number. Listen to <code>sl:slide</code> to cancel movement and <code>sl:slid</code> to read the final index.',
`const tour = document.querySelector('#studio-tour')
tour.addEventListener('sl:slid', event => console.log(event.detail.to))
Slop.slide(tour, 1)`),
  { title: 'Automatic playback', text: 'Manual navigation is the default. With <code>data-bs-ride="carousel"</code>, Slop pauses on hover and focus and skips autoplay for reduced motion. Add a visible pause control when enabling playback.',
    html: `<ul>
      <li><code>data-bs-interval</code> sets the interval in milliseconds on the carousel or on a single slide. The default is 5000.</li>
      <li><code>data-bs-wrap="false"</code> stops movement at either end.</li>
      <li><code>data-bs-touch="false"</code> turns off swipe gestures.</li>
      <li><code>data-bs-keyboard="false"</code> disables arrow key navigation.</li>
    </ul>` });

function spy(id, list) {
  const entries = [
    ['Plan', 'Pick a problem so small that it fits on one sticky note.'],
    ['Build', 'Add an input, a button and a heroic amount of whitespace.'],
    ['Launch', 'Tell the world about your brand-new sticky note.']
  ];
  return `<nav id="${id}-links" class="${list ? 'list-group mb-3' : 'nav nav-pills mb-3'}" aria-label="Project phases">
${entries.map(([name], i) => `  <a class="${list ? 'list-group-item list-group-item-action' : 'nav-link'}" href="#${id}-${i}">${name}</a>`).join('\n')}
</nav>
<div data-bs-spy="scroll" data-bs-target="#${id}-links" tabindex="0"
  class="overflow-auto rounded-3 bg-primary-subtle p-3" style="height:10rem">
${entries.map(([name,text], i) => `  <div id="${id}-${i}" style="min-height:10rem">
    <h3 class="h5">${name}</h3>
    <p>${text}</p>
  </div>`).join('\n')}
</div>`;
}

add('scrollspy', 'Scrollspy',
  'Highlight the link for the section a reader is currently viewing.',
  sample('Track a scrollable region', 'Scroll the tinted box or focus it and use the keyboard. Each fragment link must point to a visible section inside the region. Set the target to the navigation ID. The active link gets <code>.active</code> and <code>aria-current="location"</code>.',
    spy('project-steps', false)),
  sample('List group', 'You can use ordinary fragment links, a navbar or a list group. Keep the links in the same order as the target sections. Hidden sections are skipped.', spy('project-list', true)),
  script('Track the full document', 'For page-level tracking put the spy and target attributes on <code>body</code>. Set <code>data-bs-offset</code> to the height of a sticky header in pixels. Call <code>Slop.refresh()</code> after inserting new sections.',
`document.body.dataset.bsSpy = 'scroll'
document.body.dataset.bsTarget = '#outline'
document.body.dataset.bsOffset = '96'
Slop.refresh()`));

export default pages;
