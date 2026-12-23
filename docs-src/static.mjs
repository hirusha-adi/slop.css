// Keep the source shown below each preview identical to its live markup.
const pages = [];
function add(group, slug, title, intro, ...sections) {
  pages.push({ group, slug, title, intro, sections });
}
const example = (title, text, demo) => ({ title, text, demo });
const tones = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
const variants = fn => tones.map(tone => fn(tone, tone[0].toUpperCase() + tone.slice(1))).join('\n');
const wrap = html => `<div class="sl-d-flex sl-flex-wrap sl-align-items-center sl-gap-2">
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
  example('Heading scale', 'Each heading level has a matching class from <code>.sl-h1</code> to <code>.sl-h6</code>. Applying it to a paragraph changes the size without changing the document outline.',
    ['Artificial confidence', 'A second opinion', 'Magic settings', 'Team preferences', 'Workspace', 'File format'].map((v,i) => `<p class="sl-h${i+1}">${v}</p>`).join('\n')),
  example('Display type', 'Choose <code>.sl-display-1</code> for the largest display or work down to <code>.sl-display-6</code>. The sizes scale with the viewport and stop growing at a fixed maximum.',
    ['Slop', 'Sparkle', 'Delight', 'Imagine', 'Invent', 'Repeat'].map((v,i) => `<p class="sl-display-${i+1}">${v}</p>`).join('\n')),
  example('Leads and inline text', 'Introduce a section with <code>.sl-lead</code>. Use semantic elements for meaning, then layer on visual treatments such as <code>.sl-mark</code>, <code>.sl-small</code> or <code>.sl-initialism</code>.',
`<p class="sl-lead">Your next big idea comes with <strong>extra glitter</strong>.</p>
<p><span class="sl-mark">New</span> filters for <abbr class="sl-initialism" title="Artificial intelligence">AI</abbr> portraits.</p>
<p class="sl-small"><del>Thirty</del> <ins>Forty</ins> shades of <em>purple</em>.</p>`),
  example('Quotations', 'Place attribution outside the quoted passage. Alignment utilities on the figure apply to both pieces.',
`<figure class="sl-text-end">
  <blockquote class="sl-blockquote"><p>What if the button glowed even more?</p></blockquote>
  <figcaption class="sl-blockquote-footer">Nova, <cite>Quarterly design review</cite></figcaption>
</figure>`),
  example('Lists', 'Suppress markers with <code>.sl-list-unstyled</code> or pair an inline list with <code>.sl-list-inline-item</code>. Description lists accept the same column classes as any grid.',
`<ul class="sl-list-unstyled"><li>First draft</li><li>Final draft</li></ul>
<ul class="sl-list-inline">
  <li class="sl-list-inline-item">Save</li>
  <li class="sl-list-inline-item">Share</li>
</ul>
<dl class="sl-row">
  <dt class="sl-col-sm-3">Tokens</dt>
  <dd class="sl-col-sm-9">Tiny pieces of a surprisingly large bill.</dd>
</dl>`));

add('content', 'images', 'Images',
  'Fit artwork into flexible containers while keeping its original proportions.',
  example('Fluid images', 'Use <code>.sl-img-fluid</code> to limit width to the parent. Supply width and height attributes to reserve space before the browser decodes the file.',
`<img class="sl-img-fluid" src="${robot}" width="180" height="180" alt="Smiling robot">`),
  example('Thumbnails and alignment', 'A thumbnail adds a frame and shadow. Block display and automatic inline margins center the image. Use <code>.sl-float-start</code> or <code>.sl-float-end</code> to let text wrap instead.',
`<img class="sl-img-thumbnail sl-d-block sl-mx-auto" src="${sparkle}" width="128" height="128" alt="Purple four-point star">`),
  example('Alternate sources', 'Put the responsive class on the image inside <code>picture</code>. Resize the window at 576px to swap illustrations.',
`<picture>
  <source media="(min-width: 576px)" srcset="${robot}">
  <img class="sl-img-fluid" src="${sparkle}" width="120" height="120" alt="Slop artwork">
</picture>`));

const table = (classes = '', rows = '', caption = '') => `<div class="sl-table-responsive">
  <table class="sl-table${classes ? ' '+classes : ''}">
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
  example('Basic table', 'Add <code>.sl-table</code> to each table, including nested tables. Give column and row headings a scope. A caption is placed below by default.',
    table('', '', 'Token usage per response')),
  example('Stripes and hover', 'Choose <code>.sl-table-striped</code> for alternating rows or <code>.sl-table-striped-columns</code> for columns. Add <code>.sl-table-hover</code> for pointer feedback. A row or cell with <code>.sl-table-active</code> stays highlighted.',
    table('sl-table-striped sl-table-hover').replace('<tr><th scope="row">Orbit', '<tr class="sl-table-active"><th scope="row">Orbit')),
  example('Density and borders', 'Combine <code>.sl-table-sm</code> with <code>.sl-table-bordered</code> for a compact grid. Use <code>.sl-table-borderless</code> to remove separators. Apply <code>.sl-table-group-divider</code> to a section to draw a line above it.',
    table('sl-table-sm sl-table-bordered sl-caption-top sl-table-striped-columns', '', 'Compact comparison').replace('<tbody>', '<tbody class="sl-table-group-divider">')),
  example('Contextual colors', 'Apply a tone to the entire table, a section, a row or a single cell. Keep the meaning available in text alongside the color.',
    table('', variants((tone, label) => `      <tr class="sl-table-${tone}"><th scope="row">${label}</th><td>Custom</td><td>400</td></tr>`))),
  example('Responsive wrappers', 'Place the scroll class on a surrounding element. <code>.sl-table-responsive</code> scrolls at every width when necessary. Append <code>-sm</code>, <code>-md</code>, <code>-lg</code>, <code>-xl</code> or <code>-xxl</code> to scroll only below that breakpoint.',
    table('sl-text-nowrap').replace('sl-table-responsive','sl-table-responsive-md').replace('Mood','Default creative direction')));

add('content', 'figures', 'Figures',
  'Keep an illustration and its description together as one unit.',
  example('Image and caption', 'Use <code>.sl-figure-img</code> for rounded edges and caption spacing. Combine it with <code>.sl-img-fluid</code> for narrow screens. Describe the visual in the alt text and give additional context in the caption.',
`<figure class="sl-figure">
  <img class="sl-figure-img sl-img-fluid" src="${robot}" width="180" height="180" alt="Round white robot smiling">
  <figcaption class="sl-figure-caption">Our head of human relations.</figcaption>
</figure>`),
  example('Caption alignment', 'Apply a text alignment utility to the caption itself. Logical alignment follows the reading direction.',
`<figure class="sl-figure">
  <img class="sl-figure-img sl-img-thumbnail" width="148" height="148" src="${sparkle}" alt="Glossy violet sparkle">
  <figcaption class="sl-figure-caption sl-text-end">Figure 2</figcaption>
</figure>`));

const choices = '<option>Dreamy</option><option>Cosmic</option><option>Professional</option>';
const check = (id,label,type='checkbox',attrs='',extra='') => `<div class="sl-form-check${extra ? ' '+extra : ''}">
  <input class="sl-form-check-input" type="${type}" id="${id}"${attrs ? ' '+attrs : ''}>
  <label class="sl-form-check-label" for="${id}">${label}</label>
</div>`;

add('forms', 'overview', 'Forms',
  'Pair native controls with labels, hints and explicit actions. The examples on these pages keep values in your browser.',
  example('A small form', 'Connect each label to its input through a unique ID. Point <code>aria-describedby</code> to longer instructions. This demo uses a reset button so you can try changes without sending any data.',
`<form>
  <div class="sl-mb-3">
    <label class="sl-form-label" for="workspace">Workspace name</label>
    <input class="sl-form-control" id="workspace" required aria-describedby="name-help">
    <div class="sl-form-text" id="name-help">Choose a name your team will recognize.</div>
  </div>
  ${check('public','Show in our gallery')}
  <button class="sl-btn sl-btn-outline-primary sl-mt-3" type="reset">Reset</button>
</form>`),
  example('Disable a section', 'Set <code>disabled</code> on a fieldset to disable the native controls inside it. Keep an explanation visible outside the disabled region.',
`<p>Upgrade your plan to unlock these features.</p>
<fieldset disabled>
  <legend>Premium effects</legend>
  ${check('unicorns','Unlimited unicorns')}
  <button class="sl-btn sl-btn-primary" type="button">Unlock</button>
</fieldset>`));

add('forms', 'form-control', 'Form controls',
  'Give inputs and textareas a rounded surface, legible hints and a visible focus ring.',
  example('Text and help', 'Use a visible label even when the placeholder gives an example. Let the browser pick a suitable keyboard by choosing the right input type.',
`<label for="email" class="sl-form-label">Contact email</label>
<input type="email" class="sl-form-control" id="email" placeholder="you@example.com" aria-describedby="email-help">
<div id="email-help" class="sl-form-text">For project notifications only.</div>
<label for="idea" class="sl-form-label sl-mt-3">Design brief</label>
<textarea class="sl-form-control" id="idea" rows="3" placeholder="A gentle gradient, please"></textarea>`),
  example('Size and editability', 'Apply <code>.sl-form-control-sm</code> or <code>.sl-form-control-lg</code> alongside the base class. A read-only field remains selectable. The plaintext variant removes the frame.',
`<div class="sl-vstack sl-gap-2">
  <input class="sl-form-control sl-form-control-lg" aria-label="Headline" placeholder="Large">
  <input class="sl-form-control" aria-label="Summary" placeholder="Default">
  <input class="sl-form-control sl-form-control-sm" aria-label="Caption" placeholder="Small">
  <input class="sl-form-control" value="Read only" aria-label="Role" readonly>
  <input class="sl-form-control-plaintext" value="Unframed text" aria-label="Project" readonly>
  <input class="sl-form-control" value="Disabled" aria-label="Quota" disabled>
</div>`),
  example('File, color and suggestions', 'The native picker handles local files and colors. A datalist provides suggestions while leaving other values available.',
`<label class="sl-form-label" for="art">Artwork</label>
<input class="sl-form-control" type="file" accept="image/*" id="art" multiple>
<label class="sl-form-label sl-mt-3" for="tint">Tint</label>
<input type="color" class="sl-form-control sl-form-control-color" id="tint" value="#7642ed">
<label class="sl-form-label sl-mt-3" for="style">Style</label>
<input class="sl-form-control" id="style" list="style-options">
<datalist id="style-options">${choices}</datalist>`));

add('forms', 'select', 'Select',
  'Keep native select menus and style the closed control to match other fields.',
  example('Default and sizing', 'Choose <code>.sl-form-select</code> for a full-width control. Add a small or large modifier for denser or more prominent forms.',
    ['lg','','sm'].map((size,i) => `<select class="sl-form-select${size ? ' sl-form-select-'+size : ''} sl-mb-2" aria-label="Tone ${i+1}">
  ${choices}
</select>`).join('\n')),
  example('Multiple and disabled', 'The HTML <code>size</code> attribute sets the number of visible rows. Give users instructions when multiple selection needs a modifier key.',
`<label for="tones" class="sl-form-label">Choose one or more voices</label>
<select class="sl-form-select" id="tones" multiple size="3">
  ${choices}
</select>
<select class="sl-form-select sl-mt-2" aria-label="Unavailable preset" disabled>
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
  ${check('pdf','PDF','radio','name="export" value="pdf" checked','sl-form-check-inline')}
  ${check('html','HTML','radio','name="export" value="html"','sl-form-check-inline')}
</fieldset>`),
  example('Switches and reverse alignment', 'Use a checkbox with <code>role="switch"</code>. Apply <code>.sl-form-check-reverse</code> to place the control at the inline end. Give any standalone control an accessible name.',
    check('magic','Magic edits','checkbox','role="switch" checked','sl-form-switch')+'\n'+check('cats','Cat mode','checkbox','role="switch"','sl-form-switch sl-form-check-reverse')),
  example('Button appearance', 'Place <code>.sl-btn-check</code> immediately before its label. Keep the input in the focus order so the keyboard still works.',
`<input type="checkbox" class="sl-btn-check" id="turbo">
<label class="sl-btn sl-btn-outline-primary" for="turbo">Turbo mode</label>`));

add('forms', 'range', 'Range',
  'Use a slider when an approximate value is enough. Native keyboard controls work without a script.',
  example('Minimum, maximum and step', 'This slider has six possible values, starting at zero and increasing by two. Press an arrow key while the slider has focus.',
`<label class="sl-form-label" for="intensity">Sparkle intensity</label>
<input class="sl-form-range" type="range" id="intensity" min="0" max="10" step="2" value="6">
<output for="intensity" id="level">6</output>`),
  {title:'Show the current value',text:'Add this small listener after the slider to update the output as the thumb moves.',lang:'js',code:`const slider = document.getElementById('intensity')
const result = document.getElementById('level')
slider.addEventListener('input', () => {
  result.value = slider.value
})`},
  example('Unavailable controls', 'Disable the slider when a setting cannot change and display the current value alongside the label.',
`<label class="sl-form-label" for="drama">Drama at 80%</label>
<input class="sl-form-range" type="range" id="drama" value="80" disabled>`));

add('forms', 'input-group', 'Input group',
  'Join labels, units, controls and actions along one shared edge.',
  example('Add-ons', 'Place the label above the group. The browser announces the unit through <code>aria-describedby</code>.',
`<label class="sl-form-label" for="price">Subscription</label>
<div class="sl-input-group">
  <span class="sl-input-group-text">$</span>
  <input class="sl-form-control" type="number" min="0" id="price" aria-describedby="period" value="12">
  <span class="sl-input-group-text" id="period">USD / month</span>
</div>`),
  example('Multiple controls', 'The controls divide available space evenly. The small and large variants belong on the group. Apply <code>.sl-flex-nowrap</code> when every segment must stay on the same line.',
`<div class="sl-input-group sl-input-group-sm">
  <span class="sl-input-group-text">Name</span>
  <input class="sl-form-control" aria-label="First name" placeholder="First">
  <input class="sl-form-control" aria-label="Last name" placeholder="Last">
</div>
<div class="sl-input-group sl-input-group-lg sl-mt-3">
  <span class="sl-input-group-text"><input class="sl-form-check-input" type="checkbox" aria-label="Use preset"></span>
  <select class="sl-form-select" aria-label="Preset">${choices}</select>
</div>`),
  example('Button add-ons', 'Submit, reset and dropdown buttons can sit beside a field. A native reset clears the text in this example.',
`<form class="sl-input-group">
  <input class="sl-form-control" aria-label="Prompt" placeholder="Type a prompt">
  <button class="sl-btn sl-btn-outline-primary" type="reset">Clear</button>
</form>`));

add('forms', 'floating-labels', 'Floating labels',
  'Keep a field name visible after typing without a separate line above the control.',
  example('Text inputs', 'Place the input before its label in <code>.sl-form-floating</code>. Include a placeholder so CSS can distinguish an empty field from a filled one.',
`<div class="sl-form-floating">
  <input class="sl-form-control" id="project" placeholder="Project name">
  <label for="project">Project name</label>
</div>`),
  example('Textareas and selects', 'Use a height utility or a custom height on the textarea for more room. The label stays above a selected value.',
`<div class="sl-form-floating sl-mb-3">
  <textarea class="sl-form-control" style="height: 7rem" id="feedback" placeholder="Feedback"></textarea>
  <label for="feedback">Feedback</label>
</div>
<div class="sl-form-floating">
  <select class="sl-form-select" id="voice">${choices}</select>
  <label for="voice">Voice</label>
</div>`),
  example('Joined fields', 'Wrap the input and label together before adding them to a group. Keep the prefix outside the floating wrapper.',
`<div class="sl-input-group">
  <span class="sl-input-group-text">@</span>
  <div class="sl-form-floating">
    <input class="sl-form-control" id="handle" value="orbit" placeholder="Username" readonly>
    <label for="handle">Username</label>
  </div>
</div>`));

add('forms', 'layout', 'Form layout',
  'Use the same responsive grid and spacing utilities for page content and forms.',
  example('Field grid', 'Apply gutters on the row and choose a width for each column. Here the two fields stack until the small breakpoint.',
`<div class="sl-row sl-g-3">
  <div class="sl-col-sm-6">
    <label class="sl-form-label" for="title">Title</label>
    <input class="sl-form-control" id="title">
  </div>
  <div class="sl-col-sm-6">
    <label class="sl-form-label" for="caption">Caption</label>
    <input class="sl-form-control" id="caption">
  </div>
</div>`),
  example('Horizontal labels', 'Match <code>.sl-col-form-label-sm</code> or <code>.sl-col-form-label-lg</code> to the size of the adjacent control.',
`<div class="sl-row sl-g-2">
  <label class="sl-col-sm-4 sl-col-form-label sl-col-form-label-sm" for="slug">Page slug</label>
  <div class="sl-col-sm-8">
    <input class="sl-form-control sl-form-control-sm" id="slug" value="instant-glow">
  </div>
</div>`),
  example('Inline and automatic widths', 'Let the action fit its content and use the rest of the row for a text input. The visually hidden label still identifies the field.',
`<form class="sl-row sl-g-2 sl-align-items-center">
  <div class="sl-col">
    <label for="filter" class="sl-visually-hidden">Filter</label>
    <input class="sl-form-control" id="filter" placeholder="Filter">
  </div>
  <div class="sl-col-auto"><button type="reset" class="sl-btn">Clear</button></div>
</form>`));

add('forms', 'validation', 'Validation',
  'Show local validation after submission or render field-specific feedback from a server.',
  example('Validate on submit', 'Load <code>slop.js</code> and pair <code>.sl-needs-validation</code> with <code>novalidate</code>. Submission adds <code>.sl-was-validated</code>, reveals feedback and focuses the first invalid field. A valid form submits normally.',
`<form class="sl-needs-validation" novalidate>
  <label class="sl-form-label" for="team">Team name</label>
  <input class="sl-form-control" id="team" required minlength="3" aria-describedby="team-error">
  <div class="sl-invalid-feedback" id="team-error">Enter at least three characters.</div>
  <div class="sl-valid-feedback">That fits!</div>
  <button class="sl-btn sl-btn-primary sl-mt-3" type="submit">Check team</button>
</form>`),
  example('Explicit states', 'Set <code>.sl-is-valid</code> or <code>.sl-is-invalid</code> directly for server results. Pair an invalid field with <code>aria-invalid</code> and a linked explanation. Feedback belongs after its field.',
`<label class="sl-form-label" for="username">Username</label>
<div class="sl-input-group sl-has-validation">
  <span class="sl-input-group-text">@</span>
  <input class="sl-form-control sl-is-invalid" id="username" value="robot" aria-invalid="true" aria-describedby="taken">
  <div class="sl-invalid-feedback" id="taken">That handle is taken. Try robot2.</div>
</div>
<label class="sl-form-label sl-mt-3" for="region">Region</label>
<select class="sl-form-select sl-is-valid" id="region"><option>Pacific</option></select>
<div class="sl-valid-feedback">Supported region</div>`),
  example('Tooltips', 'Use a positioned wrapper and leave room for <code>.sl-valid-tooltip</code> or <code>.sl-invalid-tooltip</code> under the field. In tight layouts, inline feedback avoids overlap.',
`<div class="sl-position-relative sl-pb-5">
  <label class="sl-form-label" for="pin">Four digit PIN</label>
  <input class="sl-form-control sl-is-invalid" id="pin" value="12" aria-invalid="true" aria-describedby="pin-tip">
  <div class="sl-invalid-tooltip" id="pin-tip">Two digits missing</div>
</div>`));

export default pages;
