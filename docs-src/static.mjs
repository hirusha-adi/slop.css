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

export default pages;
