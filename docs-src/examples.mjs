import { readFileSync } from 'node:fs';
import { icon } from '../src/icons.mjs';

// Each preview is a self-contained fragment. The same markup is used for copying.
const topics = JSON.parse(readFileSync(new URL('../reference/topics.json', import.meta.url), 'utf8')).examples;
const pages = [];
function add(group, slug, intro, body, rtl = false) {
  const title = topics['examples/' + slug];
  if (!title) throw new Error('Unknown example ' + slug);
  pages.push({ group, slug, title, intro, body:body.trim(), rtl });
}
const example = name => `%ROOT%examples/${name}/index.html`;
const docs = name => `%ROOT%docs/${name}/index.html`;
const art = (name, width, classes = '') =>
  `<img src="%ROOT%demo/${name}.webp" class="img-fluid ${classes}" width="${width}" alt="">`;
const link = (name, label, classes = 'nav-link') => `<a class="${classes}" href="${example(name)}">${label}</a>`;
const cta = (name, label, tone = 'primary') => link(name, label, 'btn btn-' + tone);
const brand = `<a class="navbar-brand" href="${example('product')}">${art('sparkle',30)} Orbit</a>`;
const navLinks = `${link('product','Product')} ${link('pricing','Pricing')} ${link('blog','Journal')}`;
const actions = `<div class="hstack gap-2 flex-wrap">${cta('pricing','See plans')} ${cta('dashboard','Try the demo','outline-primary')}</div>`;
const toggleButton = (name, label, tone = 'primary') =>
  `<button class="btn btn-${tone}" data-bs-toggle="button" aria-pressed="false">${icon(name,18)} ${label}</button>`;
const wrap = html => `<div class="vstack gap-4">
${html}
</div>`;
const block = (content, classes = '') => `<section class="sl-glass p-4 p-lg-5 ${classes}">
${content}
</section>`;

const snippet = (name, intro, body) => add('Snippets', name, intro, body);

snippet('headers', 'Three responsive ways to pair site navigation with a brand and a primary action.', wrap(`
<header class="navbar">
  ${brand}
  <nav class="nav">${navLinks}</nav>
  ${cta('sign-in','Sign in')}
</header>
<header class="text-center text-bg-dark rounded p-4">
  ${art('robot',74)}
  <h2 class="h4 my-2">The Orbit journal</h2>
  <nav class="hstack gap-3 flex-wrap justify-content-center">
    ${link('blog','Latest','text-white')}
    ${link('album','Gallery','text-white')}
    ${link('dashboard','Analytics','text-white')}
  </nav>
</header>
<header class="hstack gap-3 flex-wrap py-3 border-bottom">
  ${brand}
  <span class="badge text-bg-success">Online</span>
  ${link('dashboard', 'Open workspace ' + icon('arrow',16), 'icon-link ms-auto')}
</header>`));

const hero = `<section class="sl-aurora rounded-5 p-4 p-lg-5 text-center">
  ${art('robot',124)}
  <h2 class="display-4 mt-3">Meet your <span class="sl-gradient-text">second brain.</span></h2>
  <p class="lead">It’s mostly tabs and optimistic guesses.</p>
  <div class="d-flex justify-content-center">${actions}</div>
</section>`;
snippet('heroes', 'A centered announcement and a split introduction with a responsive image.', wrap(`${hero}
<section class="row align-items-center g-4">
  <div class="col-md-7">
    <span class="badge badge-primary mb-3">Orbit Studio</span>
    <h2 class="display-5">The fastest route to a purple gradient.</h2>
    <p class="lead">Start a new project and explore our starter layouts.</p>
    ${cta('starter-template','Open starter')}
  </div>
  <div class="col-md-5 text-center">${art('sparkle',220)}</div>
</section>`));

const features = `<div class="row row-cols-1 row-cols-md-3 g-3">
${[
  ['layers','Instant layouts','Start with a template and arrange panels on a twelve-column grid.','grid'],
  ['image','Art direction','Give each render a little more room to glow.','album'],
  ['sliders','Usage reports','Review this week’s token budget and your most enthusiastic prompts.','dashboard']
].map(([glyph, title, copy, target]) => `  <div class="col">
    <article class="card card-body h-100">
      <span class="sl-tile mb-3">${icon(glyph)}</span>
      <h3 class="h4">${title}</h3>
      <p class="text-body-secondary">${copy}</p>
      ${link(target, 'Explore ' + title.toLowerCase() + ' →', 'mt-auto fw-semibold')}
    </article>
  </div>`).join('\n')}
</div>`;
snippet('features', 'Equal-height feature cards keep every call to action on the same line.', features);

const sideLinks = ['dashboard','album','pricing','blog'];
const sideMenu = (rtl = false) => `<nav class="nav nav-pills flex-column align-items-stretch gap-1">
${sideLinks.map((target, i) => {
  const label = (rtl ? ['نظرة عامة','المعرض','الأسعار','المجلة'] : ['Overview','Gallery','Plans','Journal'])[i];
  return '  ' + link(target + (rtl && target !== 'pricing' ? '-rtl' : ''), icon(['home','image','tag','book'][i],18) + ' ' + label, 'nav-link justify-content-start');
}).join('\n')}
</nav>`;
snippet('sidebars', 'A compact account rail and an expandable guide index that stack on narrow screens.',
  `<div class="row g-4 justify-content-center">
  <aside class="col-md-5 col-xl-4">
    <div class="sl-glass p-3">
      <div class="hstack gap-3 mb-3">${art('robot',48)} <strong>Milo’s workspace</strong></div>
      ${sideMenu()}
      <hr>
      ${link('sign-in','Switch account','btn btn-outline-primary w-100')}
    </div>
  </aside>
  <aside class="col-md-5 col-xl-4">
    <div class="bg-primary-subtle p-4 rounded">
      <h2 class="h4">Guides</h2>
      <details open class="mb-3">
        <summary class="fw-semibold">Layout</summary>
        <div class="vstack gap-1 mt-2">${link('grid','Grid','')} ${link('sidebars','Sidebars','')}</div>
      </details>
      <details>
        <summary class="fw-semibold">Components</summary>
        <div class="vstack gap-1 mt-2">${link('buttons','Buttons','')} ${link('modals','Modals','')}</div>
      </details>
    </div>
  </aside>
</div>`);

const footer = `<footer class="hstack flex-wrap gap-3 justify-content-between border-top pt-3">
  ${brand}
  <nav class="nav">${navLinks}</nav>
  <small class="text-body-secondary">Built with slop.css</small>
</footer>`;
snippet('footers', 'A compact footer and a larger directory of links.', wrap(`${footer}
<footer class="sl-glass p-4">
  <div class="row g-4">
    <div class="col-md-6">${brand}<p class="mt-3">The internet needed more sparkles.</p></div>
    <div class="col-6 col-md-3 vstack gap-2">
      <strong>Product</strong>
      ${link('pricing','Pricing','')} ${link('dashboard','Dashboard','')}
    </div>
    <div class="col-6 col-md-3 vstack gap-2">
      <strong>Explore</strong>
      ${link('blog','Journal','')} ${link('album','Album','')}
    </div>
  </div>
</footer>`));

function dropdown(label, tone = 'primary', position = 'dropdown') {
  return `<div class="${position}">
    <button class="btn btn-${tone} dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">${label}</button>
    <div class="dropdown-menu">
      <div class="dropdown-header">Workspace</div>
      ${link('dashboard',icon('home',16)+' Overview','dropdown-item')}
      ${link('album',icon('image',16)+' Gallery','dropdown-item')}
      <hr class="dropdown-divider">
      ${link('sign-in','Switch account','dropdown-item')}
    </div>
  </div>`;
}
snippet('dropdowns', 'Compare menu directions and use the arrow keys to browse destinations.',
  `<div class="hstack gap-3 flex-wrap justify-content-center py-5">
  ${dropdown('Workspace')}
  ${dropdown('Open above', 'outline-primary', 'dropup')}
  ${dropdown('Centered', 'secondary', 'dropdown-center')}
</div>`);

snippet('list-groups', 'Combine linked rows with descriptive text, or use native checkboxes for a task list.',
  `<div class="row g-4">
  <div class="col-lg-6">
    <h2 class="h5">Recent files</h2>
    <div class="list-group">
      ${['Preview deck','Launch assets','Product shots'].map((name,i) =>
        link(['carousel','album','product'][i], `<strong>${name}</strong><small class="text-body-secondary d-block">Updated ${i+1} hours ago</small>`, 'list-group-item list-group-item-action')).join('\n      ')}
    </div>
  </div>
  <div class="col-lg-6">
    <h2 class="h5">Launch checklist</h2>
    <div class="list-group">
      ${['Ship a landing page','Add a pricing table','Remember the product'].map((name,i) =>
        `<label class="list-group-item"><input type="checkbox" class="form-check-input me-2"${i===0?' checked':''}>${name}</label>`).join('\n      ')}
    </div>
  </div>
</div>`);

function modal(id, title, body, label = 'Close') {
  return `<dialog class="modal" id="${id}" aria-labelledby="${id}-title">
  <div class="modal-header">
    <h2 class="modal-title" id="${id}-title">${title}</h2>
    <button class="btn-close" data-bs-dismiss="modal" aria-label="${label}"></button>
  </div>
  <div class="modal-body">${body}</div>
  <div class="modal-footer"><button class="btn btn-primary" data-bs-dismiss="modal">${label}</button></div>
</dialog>`;
}
const opener = (id,label,style='primary') =>
  `<button class="btn btn-${style}" data-bs-toggle="modal" data-bs-target="#${id}">${label}</button>`;
snippet('modals', 'Open a welcome panel or a settings sheet. Escape closes either dialog.',
  `<div class="sl-scene bg-primary-subtle">
  <div class="hstack gap-3 flex-wrap justify-content-center">
    ${opener('welcome','Welcome tour')}
    ${opener('preferences','Preferences','outline-primary')}
  </div>
</div>
${modal('welcome','Welcome to Orbit', `<div class="text-center">${art('robot',120)}<p class="mt-3">Create an album, then share your best renders with the team.</p>${cta('album','Explore gallery')}</div>`)}
${modal('preferences','Preview preferences', `<label class="form-check form-switch">
  <input type="checkbox" role="switch" class="form-check-input" checked> Show image previews
</label>
<label class="form-check form-switch">
  <input type="checkbox" role="switch" class="form-check-input"> Show prompt history
</label>`,'Done')}`);

const badges = `<div class="hstack flex-wrap gap-2">
  <span class="badge text-bg-primary">${icon('sparkles',14)} AI assisted</span>
  <span class="badge badge-success">Published</span>
  <span class="badge badge-info rounded-pill">In review</span>
  <span class="badge badge-warning">3 credits left</span>
  <span class="badge badge-danger">Offline</span>
</div>`;
snippet('badges', 'Status labels, an unread count and a compact account marker.', wrap(`${badges}
<div class="hstack gap-3 flex-wrap">
  ${link('dashboard','Reports <span class="badge text-bg-light">3</span>', 'btn btn-primary')}
  <span class="hstack gap-2">${art('robot',32)} Milo <span class="badge text-bg-dark rounded-pill">Pro</span></span>
</div>`));

function crumbs(label, divider) {
  return `<nav aria-label="${label}" style="--bs-breadcrumb-divider: '${divider}'">
  <ol class="breadcrumb">
    <li class="breadcrumb-item">${link('dashboard', 'Workspace', '')}</li>
    <li class="breadcrumb-item">${link('album', 'Gallery', '')}</li>
    <li class="breadcrumb-item active" aria-current="page">${label}</li>
  </ol>
</nav>`;
}
snippet('breadcrumbs', 'Use a different separator for each path and mark the current location.', wrap(`${crumbs('Stickers','/')}
${crumbs('Icons','›')}
${crumbs('Illustrations','→')}`));

snippet('buttons', 'Pair navigation links with independent toggle buttons and grouped choices.', wrap(`${actions}
<div class="hstack gap-2 flex-wrap">
  ${toggleButton('heart','Favorite','outline-danger')}
  ${toggleButton('star','Pin','outline-primary')}
  ${toggleButton('bell','Notify me','outline-secondary')}
</div>
<div class="btn-group align-self-start" role="group" aria-label="Output size">
  ${['1×','2×','4×'].map((size,i)=>`<input type="radio" name="size" class="btn-check" id="scale-${i}"${i===0?' checked':''}>
  <label class="btn btn-outline-primary" for="scale-${i}">${size}</label>`).join('\n  ')}
</div>`));

const banner = `<section class="bg-gradient text-white rounded-5 p-4 p-md-5">
  <h2 class="display-5">One more variant?</h2>
  <p class="fs-5">Browse the whole collection of layouts and snippets.</p>
  <a class="btn btn-light" href="%ROOT%examples/index.html">See examples ${icon('arrow')}</a>
</section>`;
snippet('jumbotrons', 'A full-width banner and two compact callouts built with utility classes.', wrap(`${banner}
<div class="row g-4">
  <div class="col-md-6">${block(`<h2>Build a dashboard</h2>${cta('dashboard','Launch demo')}`,'h-100')}</div>
  <div class="col-md-6">${block(`<h2>Explore the grid</h2>${cta('grid','See layouts','outline-primary')}`,'h-100 bg-primary-subtle')}</div>
</div>`));

export default pages;
