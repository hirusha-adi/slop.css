// Keep the source shown below each preview identical to its live markup.
const pages = [];
function add(group, slug, title, intro, ...sections) {
  pages.push({ group, slug, title, intro, sections });
}
const example = (title, text, demo) => ({ title, text, demo });
const tones = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
const variants = fn => tones.map(tone => fn(tone, tone[0].toUpperCase() + tone.slice(1))).join('\n');
const wrap = html => `<div class="d-flex flex-wrap align-items-center gap-2">
${html}
</div>`;
const robot = '%ROOT%demo/robot.webp';
const sparkle = '%ROOT%demo/sparkle.webp';
const docs = '%ROOT%docs/';
const buttons = docs + 'components/buttons/index.html';
const start = docs + 'getting-started/introduction/index.html';

add('content', 'reboot', 'Reboot',
  'The base stylesheet gives native elements a consistent starting point. Add classes when a control needs a more opinionated look.',
  example('Defaults', 'Every element uses border-box sizing. The body inherits a system font stack, theme colors and a line height of 1.6. Core selectors use <code>:where()</code> so a single class can override them.',
`<h3>A quick reset</h3>
<p>One paragraph, a <a href="${start}">link to the guide</a> and some <mark>highlights</mark>.</p>
<hr>
<address>Studio 8, Cloud District</address>`),
  example('Code and keyboard input', 'Mark up commands with <code>code</code>, shortcuts with <code>kbd</code>, program output with <code>samp</code> and variable names with <code>var</code>. A preformatted block scrolls horizontally when needed.',
`<p>Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search for <var>topic</var>.</p>
<pre><code>const mood = 'sparkly'</code></pre>
<samp>Glow enabled</samp>`),
  example('Native behavior', 'Focusable elements get a visible outline for keyboard navigation. Fields and buttons inherit the surrounding type. Use the <code>hidden</code> attribute to take an element out of the layout.',
`<details>
  <summary>What gets loaded?</summary>
  <p>The CSS file is self-contained.</p>
</details>
<p hidden>Draft copy</p>`));

add('content', 'typography', 'Typography',
  'Use semantic headings for structure and type classes for visual emphasis.',
  example('Heading scale', 'Each heading level has a matching class from <code>.h1</code> to <code>.h6</code>. Applying it to a paragraph changes the size without changing the document outline.',
    ['Artificial confidence', 'A second opinion', 'Magic settings', 'Team preferences', 'Workspace', 'File format'].map((v,i) => `<p class="h${i+1}">${v}</p>`).join('\n')),
  example('Display type', 'Choose <code>.display-1</code> for the largest display or work down to <code>.display-6</code>. The sizes scale with the viewport and stop growing at a fixed maximum.',
    ['Slop', 'Sparkle', 'Delight', 'Imagine', 'Invent', 'Repeat'].map((v,i) => `<p class="display-${i+1}">${v}</p>`).join('\n')),
  example('Leads and inline text', 'Introduce a section with <code>.lead</code>. Use semantic elements for meaning, then layer on visual treatments such as <code>.mark</code>, <code>.small</code> or <code>.initialism</code>.',
`<p class="lead">Your next big idea comes with <strong>extra glitter</strong>.</p>
<p><span class="mark">New</span> filters for <abbr class="initialism" title="Artificial intelligence">AI</abbr> portraits.</p>
<p class="small"><del>Thirty</del> <ins>Forty</ins> shades of <em>purple</em>.</p>`),
  example('Quotations', 'Place attribution outside the quoted passage. Alignment utilities on the figure apply to both pieces.',
`<figure class="text-end">
  <blockquote class="blockquote"><p>What if the button glowed even more?</p></blockquote>
  <figcaption class="blockquote-footer">Nova, <cite>Quarterly design review</cite></figcaption>
</figure>`),
  example('Lists', 'Suppress markers with <code>.list-unstyled</code> or pair an inline list with <code>.list-inline-item</code>. Description lists accept the same column classes as any grid.',
`<ul class="list-unstyled"><li>First draft</li><li>Final draft</li></ul>
<ul class="list-inline">
  <li class="list-inline-item">Save</li>
  <li class="list-inline-item">Share</li>
</ul>
<dl class="row">
  <dt class="col-sm-3">Tokens</dt>
  <dd class="col-sm-9">Tiny pieces of a surprisingly large bill.</dd>
</dl>`));

add('content', 'images', 'Images',
  'Fit artwork into flexible containers while keeping its original proportions.',
  example('Fluid images', 'Use <code>.img-fluid</code> to limit width to the parent. Supply width and height attributes to reserve space before the browser decodes the file.',
`<img class="img-fluid" src="${robot}" width="180" height="180" alt="Smiling robot">`),
  example('Thumbnails and alignment', 'A thumbnail adds a frame and shadow. Block display and automatic inline margins center the image. Use <code>.float-start</code> or <code>.float-end</code> to let text wrap instead.',
`<img class="img-thumbnail d-block mx-auto" src="${sparkle}" width="128" height="128" alt="Purple four-point star">`),
  example('Alternate sources', 'Put the responsive class on the image inside <code>picture</code>. Resize the window at 576px to swap illustrations.',
`<picture>
  <source media="(min-width: 576px)" srcset="${robot}">
  <img class="img-fluid" src="${sparkle}" width="120" height="120" alt="Slop artwork">
</picture>`));

const table = (classes = '', rows = '', caption = '') => `<div class="table-responsive">
  <table class="table${classes ? ' '+classes : ''}">
    ${caption ? '<caption>'+caption+'</caption>\n    ' : ''}<thead><tr><th scope="col">Model</th><th scope="col">Mood</th><th scope="col">Tokens</th></tr></thead>
    <tbody>
${rows || `      <tr><th scope="row">Comet</th><td>Punchy</td><td>120</td></tr>
      <tr><th scope="row">Orbit</th><td>Dreamy</td><td>480</td></tr>
      <tr><th scope="row">Nova</th><td>Cosmic</td><td>960</td></tr>`}
    </tbody>
  </table>
</div>`;

add('content', 'tables', 'Tables',
  'Compare structured values with captions, contextual colors and responsive scrolling.',
  example('Basic table', 'Add <code>.table</code> to each table, including nested tables. Give column and row headings a scope. A caption is placed below by default.',
    table('', '', 'Token usage per response')),
  example('Stripes and hover', 'Choose <code>.table-striped</code> for alternating rows or <code>.table-striped-columns</code> for columns. Add <code>.table-hover</code> for pointer feedback. A row or cell with <code>.table-active</code> stays highlighted.',
    table('table-striped table-hover').replace('<tr><th scope="row">Orbit', '<tr class="table-active"><th scope="row">Orbit')),
  example('Density and borders', 'Combine <code>.table-sm</code> with <code>.table-bordered</code> for a compact grid. Use <code>.table-borderless</code> to remove separators. Apply <code>.table-group-divider</code> to a section to draw a line above it.',
    table('table-sm table-bordered caption-top table-striped-columns', '', 'Compact comparison').replace('<tbody>', '<tbody class="table-group-divider">')),
  example('Contextual colors', 'Apply a tone to the entire table, a section, a row or a single cell. Keep the meaning available in text alongside the color.',
    table('', variants((tone, label) => `      <tr class="table-${tone}"><th scope="row">${label}</th><td>Custom</td><td>400</td></tr>`))),
  example('Responsive wrappers', 'Place the scroll class on a surrounding element. <code>.table-responsive</code> scrolls at every width when necessary. Append <code>-sm</code>, <code>-md</code>, <code>-lg</code>, <code>-xl</code> or <code>-xxl</code> to scroll only below that breakpoint.',
    table('text-nowrap').replace('table-responsive','table-responsive-md').replace('Mood','Default creative direction')));

add('content', 'figures', 'Figures',
  'Keep an illustration and its description together as one unit.',
  example('Image and caption', 'Use <code>.figure-img</code> for rounded edges and caption spacing. Combine it with <code>.img-fluid</code> for narrow screens. Describe the visual in the alt text and give additional context in the caption.',
`<figure class="figure">
  <img class="figure-img img-fluid" src="${robot}" width="180" height="180" alt="Round white robot smiling">
  <figcaption class="figure-caption">Our head of human relations.</figcaption>
</figure>`),
  example('Caption alignment', 'Apply a text alignment utility to the caption itself. Logical alignment follows the reading direction.',
`<figure class="figure">
  <img class="figure-img img-thumbnail" width="148" height="148" src="${sparkle}" alt="Glossy violet sparkle">
  <figcaption class="figure-caption text-end">Figure 2</figcaption>
</figure>`));

const choices = '<option>Dreamy</option><option>Cosmic</option><option>Professional</option>';
const check = (id,label,type='checkbox',attrs='',extra='') => `<div class="form-check${extra ? ' '+extra : ''}">
  <input class="form-check-input" type="${type}" id="${id}"${attrs ? ' '+attrs : ''}>
  <label class="form-check-label" for="${id}">${label}</label>
</div>`;

add('forms', 'overview', 'Forms',
  'Pair native controls with labels, hints and explicit actions. The examples on these pages keep values in your browser.',
  example('A small form', 'Connect each label to its input through a unique ID. Point <code>aria-describedby</code> to longer instructions. This demo uses a reset button so you can try changes without sending any data.',
`<form>
  <div class="mb-3">
    <label class="form-label" for="workspace">Workspace name</label>
    <input class="form-control" id="workspace" required aria-describedby="name-help">
    <div class="form-text" id="name-help">Choose a name your team will recognize.</div>
  </div>
  ${check('public','Show in our gallery')}
  <button class="btn btn-outline-primary mt-3" type="reset">Reset</button>
</form>`),
  example('Disable a section', 'Set <code>disabled</code> on a fieldset to disable the native controls inside it. Keep an explanation visible outside the disabled region.',
`<p>Upgrade your plan to unlock these features.</p>
<fieldset disabled>
  <legend>Premium effects</legend>
  ${check('unicorns','Unlimited unicorns')}
  <button class="btn btn-primary" type="button">Unlock</button>
</fieldset>`));

add('forms', 'form-control', 'Form controls',
  'Give inputs and textareas a rounded surface, legible hints and a visible focus ring.',
  example('Text and help', 'Use a visible label even when the placeholder gives an example. Let the browser pick a suitable keyboard by choosing the right input type.',
`<label for="email" class="form-label">Contact email</label>
<input type="email" class="form-control" id="email" placeholder="you@example.com" aria-describedby="email-help">
<div id="email-help" class="form-text">For project notifications only.</div>
<label for="idea" class="form-label mt-3">Design brief</label>
<textarea class="form-control" id="idea" rows="3" placeholder="A gentle gradient, please"></textarea>`),
  example('Size and editability', 'Apply <code>.form-control-sm</code> or <code>.form-control-lg</code> alongside the base class. A read-only field remains selectable. The plaintext variant removes the frame.',
`<div class="vstack gap-2">
  <input class="form-control form-control-lg" aria-label="Headline" placeholder="Large">
  <input class="form-control" aria-label="Summary" placeholder="Default">
  <input class="form-control form-control-sm" aria-label="Caption" placeholder="Small">
  <input class="form-control" value="Read only" aria-label="Role" readonly>
  <input class="form-control-plaintext" value="Unframed text" aria-label="Project" readonly>
  <input class="form-control" value="Disabled" aria-label="Quota" disabled>
</div>`),
  example('File, color and suggestions', 'The native picker handles local files and colors. A datalist provides suggestions while leaving other values available.',
`<label class="form-label" for="art">Artwork</label>
<input class="form-control" type="file" accept="image/*" id="art" multiple>
<label class="form-label mt-3" for="tint">Tint</label>
<input type="color" class="form-control form-control-color" id="tint" value="#7642ed">
<label class="form-label mt-3" for="style">Style</label>
<input class="form-control" id="style" list="style-options">
<datalist id="style-options">${choices}</datalist>`));

add('forms', 'select', 'Select',
  'Keep native select menus and style the closed control to match other fields.',
  example('Default and sizing', 'Choose <code>.form-select</code> for a full-width control. Add a small or large modifier for denser or more prominent forms.',
    ['lg','','sm'].map((size,i) => `<select class="form-select${size ? ' form-select-'+size : ''} mb-2" aria-label="Tone ${i+1}">
  ${choices}
</select>`).join('\n')),
  example('Multiple and disabled', 'The HTML <code>size</code> attribute sets the number of visible rows. Give users instructions when multiple selection needs a modifier key.',
`<label for="tones" class="form-label">Choose one or more voices</label>
<select class="form-select" id="tones" multiple size="3">
  ${choices}
</select>
<select class="form-select mt-2" aria-label="Unavailable preset" disabled>
  <option>Custom model unavailable</option>
</select>`));

add('forms', 'checks-radios', 'Checks and radios',
  'Choose checkboxes for independent options, radios for one choice, or switches for settings that take effect immediately.',
  example('Checkboxes', 'Use a label next to the input to make the entire description clickable. A disabled checkbox dims its label too.',
    check('cloud','Cloud sync','checkbox','checked')+'\n'+check('draft','Keep drafts')+'\n'+check('archive','Archive to tape','checkbox','disabled')),
  {title:'Mixed state',text:'Set the DOM property from JavaScript to show that only some child options are selected. It does not affect the submitted value.',lang:'js',code:"document.querySelector('#cloud').indeterminate = true"},
  example('Inline choices', 'Give every radio in a group the same name and each option its own value. Use a fieldset and legend to name the group.',
`<fieldset>
  <legend>Export format</legend>
  ${check('pdf','PDF','radio','name="export" value="pdf" checked','form-check-inline')}
  ${check('html','HTML','radio','name="export" value="html"','form-check-inline')}
</fieldset>`),
  example('Switches and reverse alignment', 'Use a checkbox with <code>role="switch"</code>. Apply <code>.form-check-reverse</code> to place the control at the inline end. Give any standalone control an accessible name.',
    check('magic','Magic edits','checkbox','role="switch" checked','form-switch')+'\n'+check('cats','Cat mode','checkbox','role="switch"','form-switch form-check-reverse')),
  example('Button appearance', 'Place <code>.btn-check</code> immediately before its label. Keep the input in the focus order so the keyboard still works.',
`<input type="checkbox" class="btn-check" id="turbo">
<label class="btn btn-outline-primary" for="turbo">Turbo mode</label>`));

add('forms', 'range', 'Range',
  'Use a slider when an approximate value is enough. Native keyboard controls work without a script.',
  example('Minimum, maximum and step', 'This slider has six possible values, starting at zero and increasing by two. Press an arrow key while the slider has focus.',
`<label class="form-label" for="intensity">Sparkle intensity</label>
<input class="form-range" type="range" id="intensity" min="0" max="10" step="2" value="6">`),
  {title:'Show the current value',text:'Add this small listener after the slider to update the output as the thumb moves.',lang:'js',code:`const slider = document.getElementById('intensity')
const result = document.createElement('output')
result.htmlFor.add('intensity')
result.value = slider.value
slider.after(result)
slider.addEventListener('input', () => {
  result.value = slider.value
})`},
  example('Unavailable controls', 'Disable the slider when a setting cannot change and display the current value alongside the label.',
`<label class="form-label" for="drama">Drama at 80%</label>
<input class="form-range" type="range" id="drama" value="80" disabled>`));

add('forms', 'input-group', 'Input group',
  'Join labels, units, controls and actions along one shared edge.',
  example('Add-ons', 'Place the label above the group. The browser announces the unit through <code>aria-describedby</code>.',
`<label class="form-label" for="price">Subscription</label>
<div class="input-group">
  <span class="input-group-text">$</span>
  <input class="form-control" type="number" min="0" id="price" aria-describedby="period" value="12">
  <span class="input-group-text" id="period">USD / month</span>
</div>`),
  example('Multiple controls', 'The controls divide available space evenly. The small and large variants belong on the group. Apply <code>.flex-nowrap</code> when every segment must stay on the same line.',
`<div class="input-group input-group-sm">
  <span class="input-group-text">Name</span>
  <input class="form-control" aria-label="First name" placeholder="First">
  <input class="form-control" aria-label="Last name" placeholder="Last">
</div>
<div class="input-group input-group-lg mt-3">
  <span class="input-group-text"><input class="form-check-input" type="checkbox" aria-label="Use preset"></span>
  <select class="form-select" aria-label="Preset">${choices}</select>
</div>`),
  example('Button add-ons', 'Submit, reset and dropdown buttons can sit beside a field. A native reset clears the text in this example.',
`<form class="input-group">
  <input class="form-control" aria-label="Prompt" placeholder="Type a prompt">
  <button class="btn btn-outline-primary" type="reset">Clear</button>
</form>`));

add('forms', 'floating-labels', 'Floating labels',
  'Keep a field name visible after typing without a separate line above the control.',
  example('Text inputs', 'Place the input before its label in <code>.form-floating</code>. Include a placeholder so CSS can distinguish an empty field from a filled one.',
`<div class="form-floating">
  <input class="form-control" id="project" placeholder="Project name">
  <label for="project">Project name</label>
</div>`),
  example('Textareas and selects', 'Use a height utility or a custom height on the textarea for more room. The label stays above a selected value.',
`<div class="form-floating mb-3">
  <textarea class="form-control" style="height: 7rem" id="feedback" placeholder="Feedback"></textarea>
  <label for="feedback">Feedback</label>
</div>
<div class="form-floating">
  <select class="form-select" id="voice">${choices}</select>
  <label for="voice">Voice</label>
</div>`),
  example('Joined fields', 'Wrap the input and label together before adding them to a group. Keep the prefix outside the floating wrapper.',
`<div class="input-group">
  <span class="input-group-text">@</span>
  <div class="form-floating">
    <input class="form-control" id="handle" value="orbit" placeholder="Username" readonly>
    <label for="handle">Username</label>
  </div>
</div>`));

add('forms', 'layout', 'Form layout',
  'Use the same responsive grid and spacing utilities for page content and forms.',
  example('Field grid', 'Apply gutters on the row and choose a width for each column. Here the two fields stack until the small breakpoint.',
`<div class="row g-3">
  <div class="col-sm-6">
    <label class="form-label" for="title">Title</label>
    <input class="form-control" id="title">
  </div>
  <div class="col-sm-6">
    <label class="form-label" for="caption">Caption</label>
    <input class="form-control" id="caption">
  </div>
</div>`),
  example('Horizontal labels', 'Match <code>.col-form-label-sm</code> or <code>.col-form-label-lg</code> to the size of the adjacent control.',
`<div class="row g-2">
  <label class="col-sm-4 col-form-label col-form-label-sm" for="slug">Page slug</label>
  <div class="col-sm-8">
    <input class="form-control form-control-sm" id="slug" value="instant-glow">
  </div>
</div>`),
  example('Inline and automatic widths', 'Let the action fit its content and use the rest of the row for a text input. The visually hidden label still identifies the field.',
`<form class="row g-2 align-items-center">
  <div class="col">
    <label for="filter" class="visually-hidden">Filter</label>
    <input class="form-control" id="filter" placeholder="Filter">
  </div>
  <div class="col-auto"><button type="reset" class="btn">Clear</button></div>
</form>`));

add('forms', 'validation', 'Validation',
  'Show local validation after submission or render field-specific feedback from a server.',
  example('Validate on submit', 'Load <code>slop.js</code> and pair <code>.needs-validation</code> with <code>novalidate</code>. Submission adds <code>.was-validated</code>, reveals feedback and focuses the first invalid field. A valid form submits normally.',
`<form class="needs-validation" novalidate>
  <label class="form-label" for="team">Team name</label>
  <input class="form-control" id="team" required minlength="3" aria-describedby="team-error">
  <div class="invalid-feedback" id="team-error">Enter at least three characters.</div>
  <div class="valid-feedback">That fits!</div>
  <button class="btn btn-primary mt-3" type="submit">Check team</button>
</form>`),
  example('Explicit states', 'Set <code>.is-valid</code> or <code>.is-invalid</code> directly for server results. Pair an invalid field with <code>aria-invalid</code> and a linked explanation. Feedback belongs after its field.',
`<label class="form-label" for="username">Username</label>
<div class="input-group has-validation">
  <span class="input-group-text">@</span>
  <input class="form-control is-invalid" id="username" value="robot" aria-invalid="true" aria-describedby="taken">
  <div class="invalid-feedback" id="taken">That handle is taken. Try robot2.</div>
</div>
<label class="form-label mt-3" for="region">Region</label>
<select class="form-select is-valid" id="region"><option>Pacific</option></select>
<div class="valid-feedback">Supported region</div>`),
  example('Tooltips', 'Use a positioned wrapper and leave room for <code>.valid-tooltip</code> or <code>.invalid-tooltip</code> under the field. In tight layouts, inline feedback avoids overlap.',
`<div class="position-relative mb-5">
  <label class="form-label" for="pin">Four digit PIN</label>
  <input class="form-control is-invalid" id="pin" value="12" aria-invalid="true" aria-describedby="pin-tip">
  <div class="invalid-tooltip" id="pin-tip">Two digits missing</div>
</div>`));

const close = '<button type="button" class="btn-close" aria-label="Dismiss message" data-bs-dismiss="alert"></button>';
const buttonVariants = prefix => wrap(variants((tone, label) =>
  `  <button type="button" class="btn btn-${prefix}${tone}">${label}</button>`));

add('components', 'alerts', 'Alerts',
  'Show the outcome of an action near the place it happened. Reserve urgent announcements for messages that need immediate attention.',
  example('Contextual alerts', 'Pair <code>.alert</code> with a contextual tone. Include a meaningful status in the text so the message still works without color.',
    variants((tone,label) => `<div class="alert alert-${tone}"><strong>${label}</strong> · ${{
      primary:'Meet your new copilot.', secondary:'Your plan renews next month.', success:'Changes saved.', danger:'Upload failed.',
      warning:'Two credits remaining.', info:'A new version is available.', light:'Notes are private.', dark:'Incognito mode is on.'
    }[tone]}</div>`)),
  example('Rich content', 'Use <code>.alert-heading</code> and <code>.alert-link</code> inside a longer explanation. Hide decorative icons from screen readers.',
`<div class="alert alert-info">
  <h3 class="alert-heading h5"><span aria-hidden="true">✦</span> Start with a button</h3>
  <p>Choose a shape and tone from the <a class="alert-link" href="${buttons}">button guide</a>.</p>
</div>`),
  example('Dismiss a message', 'Load <code>slop.js</code> and add <code>data-bs-dismiss="alert"</code> to a labeled close button. The dismissible class reserves room for the control. Reload to try again.',
`<div class="alert alert-success alert-dismissible" role="alert">
  <strong>All set!</strong> Your avatar has a fresh coat of chrome.
  ${close}
</div>`));

add('components', 'badge', 'Badges',
  'Use a compact label for a count, state or short qualifier. Badges scale with the surrounding font.',
  example('Inline and pill shapes', 'The base class creates a soft label. Add <code>.rounded-pill</code> to round the ends. Keep badge content brief so it fits on a single line.',
`<h3>Studio <span class="badge rounded-pill">✦ Beta</span></h3>
<p>Exports <span class="badge text-bg-success">Ready</span></p>`),
  example('Color options', 'Use <code>.text-bg-*</code> for a solid fill and matching foreground, or <code>.badge-*</code> for Slop’s tinted variation.',
    wrap(variants((tone,label) => `  <span class="badge text-bg-${tone}">${label}</span>`))+'\n<div class="mt-2"></div>\n'+
    wrap(variants((tone,label) => `  <span class="badge badge-${tone}">${label}</span>`))),
  example('Corner counts', 'Anchor the badge to a positioned parent. Visually hidden text explains what the number counts.',
`<a class="btn btn-primary position-relative" href="${buttons}">
  Buttons
  <span class="badge rounded-pill text-bg-danger position-absolute top-0 start-100 translate-middle">
    8 <span class="visually-hidden">color variants</span>
  </span>
</a>`));

const trail = divider => `<nav aria-label="Breadcrumb"${divider ? ' style="--bs-breadcrumb-divider: '+divider+'"' : ''}>
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="%ROOT%index.html">Home</a></li>
    <li class="breadcrumb-item"><a href="${start}">Docs</a></li>
    <li class="breadcrumb-item active" aria-current="page">Breadcrumb</li>
  </ol>
</nav>`;
add('components', 'breadcrumb', 'Breadcrumb',
  'Give readers a short path back to higher levels of the site.',
  example('A labeled trail', 'Use an ordered list inside a named navigation landmark. Mark the current page with <code>aria-current="page"</code> and leave it unlinked.', trail()),
  example('Alternate dividers', 'Override <code>--bs-breadcrumb-divider</code> with a quoted CSS string. An empty string hides the divider without removing the space.', trail("'›'")));

add('components', 'buttons', 'Buttons',
  'Pick a gradient action, a quieter outline or a text link. Use a button for an action and an anchor for navigation.',
  example('Filled buttons', 'Start with <code>.btn</code> and add a tone. Use <code>type="button"</code> inside forms to avoid an accidental submit. These samples demonstrate appearance only.',
    buttonVariants('')),
  example('Outlines', 'Choose an outline when several actions compete for attention. Hover or focus a sample to check the interactive state.',
    buttonVariants('outline-')),
  example('Sizes and links', 'Mix <code>.btn-sm</code>, the base size and <code>.btn-lg</code> as needed. A link can have button styling without losing its native navigation behavior.',
    wrap(`  <a class="btn btn-primary btn-sm" href="${start}">Quick start</a>
  <a class="btn btn-primary" href="${start}">Read docs</a>
  <a class="btn btn-primary btn-lg" href="${start}">Get started</a>
  <a class="btn btn-link" href="${start}">Learn more →</a>`)),
  example('Custom buttons', 'Override the Bootstrap button variables directly for a single control, or move them into a reusable class. The size and hover values apply to this button alone.',
`<button class="btn btn-primary" type="button"
  style="--bs-btn-padding-y: .48rem; --bs-btn-padding-x: 1.6rem; --bs-btn-font-size: .88rem; --bs-btn-border-radius: 2rem; --bs-btn-bg: #7432ea; --bs-btn-hover-bg: #a21887">
  Custom glow
</button>`),
  example('Block actions', 'Use a grid wrapper to stretch an action to its parent. Switch to flex at a breakpoint to shrink it back to its content width.',
`<div class="d-grid d-md-flex gap-2">
  <a class="btn btn-primary" href="${start}">Explore the library</a>
  <button class="btn btn-outline-secondary" disabled>Coming soon</button>
</div>`),
  example('Pressed and disabled states', 'Load <code>slop.js</code> for a persistent pressed state. Initialize the class and <code>aria-pressed</code> together. Use native <code>disabled</code> on buttons. For an unavailable link, omit its href and set <code>aria-disabled</code>.',
    wrap(`  <button type="button" class="btn btn-outline-primary" data-bs-toggle="button" aria-pressed="false">✦ Extra sparkle</button>
  <button type="button" class="btn btn-outline-success active" data-bs-toggle="button" aria-pressed="true">Auto-save</button>
  <a class="btn btn-secondary disabled" aria-disabled="true" role="link">Archived</a>`)));

const segments = (type, name, classes, labels) => `<div class="${classes}" role="group" aria-label="${name}">
${labels.map((label,i) => `  <input type="${type}" class="btn-check" id="${name}-${i}" name="${name}" value="${label}"${i===0 ? ' checked' : ''}>
  <label class="btn btn-outline-primary" for="${name}-${i}">${label}</label>`).join('\n')}
</div>`;
add('components', 'button-group', 'Button group',
  'Keep related actions together with shared edges and a name for the whole group.',
  example('Single choice', 'Place each radio immediately before its label. Radio controls sharing a name allow one active choice. Arrow keys move between options.',
    segments('radio','Quality','btn-group',['Draft','Fine','Ultra'])),
  example('Multiple choices', 'Use checkboxes to toggle options independently. Apply <code>.btn-group-sm</code> or <code>.btn-group-lg</code> to the parent to size every button.',
    segments('checkbox','Effects','btn-group btn-group-sm',['Glow','Blur','Shine'])),
  example('Toolbar and menus', 'Name each group and give the wrapping toolbar a separate label. A nested group can host a <code>slop.js</code> dropdown.',
`<div class="btn-toolbar" role="toolbar" aria-label="Documentation">
  <div class="btn-group" role="group" aria-label="Browse">
    <a class="btn btn-primary" href="${start}">Start</a>
    <div class="btn-group" role="group" aria-label="Additional guides">
      <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">More</button>
      <div class="dropdown-menu">
        <a class="dropdown-item" href="${buttons}">Buttons</a>
        <a class="dropdown-item" href="${docs}forms/overview/index.html">Forms</a>
      </div>
    </div>
  </div>
  <a class="btn btn-outline-primary" href="%ROOT%index.html">Home</a>
</div>`),
  example('Vertical group', 'Use <code>.btn-group-vertical</code> to stack longer labels in a narrow sidebar.',
    segments('radio','Layout','btn-group-vertical',['Wide layout','Compact layout','Reading mode'])));

add('components', 'card', 'Cards',
  'Arrange imagery, text and actions on a frosted surface. Cards expand to fill their parent, so a grid column or a width rule can control their size.',
  example('A single card', 'Use a body for internal padding. A title, subtitle and text establish hierarchy while a regular button provides the action.',
`<article class="card" style="max-width: 21rem">
  <div class="card-body">
    <img src="${robot}" width="80" height="80" alt="" class="mb-3">
    <h3 class="card-title">Meet Orbit</h3>
    <p class="card-subtitle">Assistant of the month</p>
    <p class="card-text">Turns perfectly good ideas into stunning gradients.</p>
    <a class="btn btn-primary" href="${start}">Get started →</a>
  </div>
</article>`),
  example('Headers, footers and lists', 'Place list groups directly in the card for edge-to-edge rows. Add <code>.card-header-tabs</code> or <code>.card-header-pills</code> to a nav inside the header for navigation.',
`<article class="card">
  <header class="card-header">Starter kit</header>
  <div class="card-body"><h3 class="card-title">UI essentials</h3></div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">1 gradient engine</li>
    <li class="list-group-item">Unlimited gleam</li>
  </ul>
  <footer class="card-footer">
    <a class="card-link" href="${start}">Introduction</a>
    <a class="card-link" href="${buttons}">Buttons</a>
  </footer>
</article>`),
  example('Media and overlays', 'Use <code>.card-img-top</code> or <code>.card-img-bottom</code> for an image at an edge. For an overlay, use a full-card image and keep the text short enough to read at narrow widths.',
`<article class="card bg-dark" style="max-width: 22rem">
  <img class="card-img" src="${sparkle}" alt="" height="210">
  <div class="card-img-overlay">
    <h3 class="card-title">Afterglow</h3>
    <p class="card-text">A field guide to holographic stars.</p>
  </div>
</article>`),
  example('Horizontal card', 'Use a row with no gutters inside the card. At small widths these columns stack automatically.',
`<article class="card">
  <div class="row g-0 align-items-center">
    <div class="col-sm-4">
      <img class="card-img-top" src="${robot}" alt="" height="160">
    </div>
    <div class="col-sm-8">
      <div class="card-body"><h3 class="card-title">The design team</h3><p class="card-text">One robot. Many hats.</p></div>
    </div>
  </div>
</article>`),
  example('Connected cards', 'Use <code>.card-group</code> to connect cards from the small breakpoint upward. For separated cards, wrap each in a grid column and use <code>.h-100</code> for equal heights.',
`<div class="card-group">
  <article class="card"><div class="card-body"><h3 class="card-title">Free</h3>One sparkle</div></article>
  <article class="card text-bg-primary"><div class="card-body"><h3 class="card-title">Plus</h3>All the sparkles</div></article>
</div>`));

add('components', 'close-button', 'Close button',
  'Use a compact icon to dismiss its containing alert, dialog, drawer or toast.',
  example('Dismiss a parent', 'Provide an accessible label because the icon is decorative. Use <code>data-bs-dismiss</code> with the component name and load <code>slop.js</code> to handle the click.',
`<div class="alert alert-dismissible alert-primary">
  Close this announcement.
  ${close}
</div>`),
  example('Contrast and disabled state', 'The close button inherits text color. A white variant works against a dark background. The native disabled attribute blocks clicks.',
`<div class="bg-dark rounded p-2">
  <button type="button" class="btn-close btn-close-white" aria-label="Close" disabled></button>
</div>`));

add('components', 'list-group', 'List group',
  'Display related rows, link to other pages or switch among panels with the same list structure.',
  example('States and counts', 'Use <code>.list-group-item</code> for each row. An active row stands out with a gradient. Pair the active class with <code>aria-current</code> when a row represents the current view.',
`<ul class="list-group">
  <li class="list-group-item active" aria-current="true">All renders</li>
  <li class="list-group-item d-flex justify-content-between align-items-center">Favorites <span class="badge rounded-pill">17</span></li>
  <li class="list-group-item disabled" aria-disabled="true">Archive unavailable</li>
</ul>`),
  example('Links and flush edges', 'Use <code>.list-group-item-action</code> on links or buttons for hover and focus feedback. Flush rows work well inside a card.',
`<div class="list-group list-group-flush">
  <a class="list-group-item list-group-item-action" href="${start}">Quick start</a>
  <a class="list-group-item list-group-item-action" href="${buttons}">Button guide</a>
</div>`),
  example('Counters and direction', 'Use <code>.list-group-numbered</code> to number items automatically. Add <code>.list-group-horizontal</code> or a responsive suffix from <code>-sm</code> to <code>-xxl</code> to place them side by side.',
`<ol class="list-group list-group-numbered list-group-horizontal-sm">
  <li class="list-group-item">Write</li>
  <li class="list-group-item">Refine</li>
  <li class="list-group-item">Publish</li>
</ol>`),
  example('Contextual rows', 'Place the variant on each item. To make a row selectable, wrap a native check or radio input in a label with the same item classes.',
`<ul class="list-group">
${variants((tone,label) => `  <li class="list-group-item list-group-item-${tone}">${label}</li>`)}
</ul>`),
  example('Tabbed content', 'Load <code>slop.js</code> to activate linked panes with <code>data-bs-toggle="list"</code>. Each tab targets one unique panel ID. Use the arrow keys to move between tabs.',
`<div class="row g-3">
  <div class="col-sm-4">
    <div class="list-group" role="tablist" aria-label="Studio">
      <button role="tab" id="draft-tab" type="button" data-bs-toggle="list" data-bs-target="#drafts" class="list-group-item list-group-item-action active">Drafts</button>
      <button role="tab" id="saved-tab" type="button" data-bs-toggle="list" data-bs-target="#saved" class="list-group-item list-group-item-action">Saved</button>
    </div>
  </div>
  <div class="col-sm-8 tab-content">
    <div class="tab-pane active" id="drafts" role="tabpanel" aria-labelledby="draft-tab">3 drafts need your attention.</div>
    <div class="tab-pane" id="saved" role="tabpanel" aria-labelledby="saved-tab">12 saved projects.</div>
  </div>
</div>`));

const pagination = classes => `<nav aria-label="Component pages">
  <ul class="pagination ${classes}">
    <li class="page-item"><a class="page-link" href="${docs}components/list-group/index.html" aria-label="Previous page">‹</a></li>
    <li class="page-item"><a class="page-link" href="${docs}components/list-group/index.html">1</a></li>
    <li class="page-item active"><span class="page-link" aria-current="page">2</span></li>
    <li class="page-item"><a class="page-link" href="${docs}components/placeholders/index.html">3</a></li>
    <li class="page-item"><a class="page-link" href="${docs}components/placeholders/index.html" aria-label="Next page">›</a></li>
  </ul>
</nav>`.replace('pagination "', 'pagination"');
add('components', 'pagination', 'Pagination',
  'Offer a short sequence of links to nearby pages. Give each navigation landmark a useful name.',
  example('Page links', 'Mark the current page with <code>aria-current="page"</code>. When a direction is unavailable, use a span inside a disabled item so the keyboard skips it.', pagination('')),
  example('Sizing and alignment', 'Use <code>.pagination-sm</code> or <code>.pagination-lg</code> on the list. Flex utilities change alignment without changing the reading order.', pagination('pagination-sm justify-content-center')));

add('components', 'placeholders', 'Placeholders',
  'Reserve space for content that is still loading. Match the approximate proportions of the final layout to keep nearby elements steady.',
  example('Skeleton card', 'Set the width of each placeholder with a grid or sizing utility. Hide the decoration from assistive technology and include a single status message for the region.',
`<div class="card" aria-busy="true">
  <div class="card-body">
    <span class="visually-hidden" role="status">Loading preview…</span>
    <div class="placeholder-glow" aria-hidden="true">
      <span class="placeholder placeholder-lg col-6"></span>
      <p><span class="placeholder col-10"></span>
      <span class="placeholder col-8"></span></p>
      <span class="placeholder bg-primary col-4"></span>
    </div>
  </div>
</div>`),
  example('Sizes and animation', 'Use <code>.placeholder-wave</code> for a traveling highlight or <code>.placeholder-glow</code> for a gentle pulse. Slop reduces animation when requested by the operating system.',
`<div class="placeholder-wave vstack gap-2" aria-hidden="true">
  <span class="placeholder placeholder-xs col-8"></span>
  <span class="placeholder placeholder-sm col-5"></span>
  <span class="placeholder col-11"></span>
  <span class="placeholder placeholder-lg col-6"></span>
</div>`));

const progress = (label,value,classes='',text='',style='') => `<div class="progress" role="progressbar" aria-label="${label}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"${style ? ' style="'+style+'"' : ''}>
  <div class="progress-bar${classes ? ' '+classes : ''}" style="width: ${value}%">${text}</div>
</div>`;
add('components', 'progress', 'Progress',
  'Visualize completed work with one bar or several segments on a shared track.',
  example('Track and value', 'Set the percentage width on the bar. Keep <code>aria-valuenow</code> on the outer progress element in sync whenever the value changes.',
    progress('Uploading',65)),
  example('Labels and height', 'Use <code>--bs-progress-height</code> to make more room for a short label. Place longer descriptions above the track so narrow percentages do not clip them.',
    progress('Rendering',72,'','72%','--bs-progress-height: 1.6rem')),
  example('Striped and animated', 'Add a background utility for a solid color. Pair <code>.progress-bar-striped</code> with <code>.progress-bar-animated</code> while the task is running.',
    progress('Converting',84,'bg-success progress-bar-striped progress-bar-animated')),
  example('Stacked segments', 'Use one labeled progress element per segment. Set widths on the wrappers, keep the total at or below 100% and let each inner bar fill its own portion.',
`<div class="progress-stacked">
  ${progress('Text',35,'bg-primary','','width: 35%').replace(' style="width: 35%"></div>','></div>')}
  ${progress('Images',25,'bg-info','','width: 25%').replace(' style="width: 25%"></div>','></div>')}
</div>`));

add('components', 'spinners', 'Spinners',
  'Show ongoing work when there is no meaningful percentage to display.',
  example('Rotating border', 'A spinner uses the current text color. Include one readable status for screen readers and mark any repeated decoration as hidden.',
`<div class="d-flex flex-wrap align-items-center gap-2" role="status">
${variants(tone => `  <span class="spinner-border text-${tone}" aria-hidden="true"></span>`)}
  <span class="visually-hidden">Loading</span>
</div>`),
  example('Growing spinner', 'Use the matching small modifier for compact indicators. Center a single spinner with flex utilities or set a custom <code>--bs-spinner-size</code>.',
`<div class="d-flex justify-content-center align-items-center gap-3 text-primary" role="status">
  <span class="spinner-grow spinner-grow-sm"></span>
  <span class="spinner-grow"></span>
  <span class="spinner-grow" style="--bs-spinner-size: 3rem"></span>
  <span class="visually-hidden">Generating…</span>
</div>`),
  example('Busy action', 'Disable the button while waiting. Let its text describe the work and hide the redundant spinner from assistive technology.',
`<button class="btn btn-primary" type="button" disabled aria-busy="true">
  <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
  Generating…
</button>`));

export default pages;
