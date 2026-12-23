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

const template = (name, intro, body) => add('Templates', name, intro, body);
const localize = rtl => (english, arabic) => rtl ? arabic : english;
const colors = ['primary','info','danger','success','warning','secondary'];
const artNames = ['robot','sparkle','sparkle','robot','sparkle','robot'];

function album(rtl) {
  const t = localize(rtl);
  const titles = t(['Orbit','Starlight','Eclipse','Daydream','Solar','Echo'], ['مدار','وهج','كسوف','خيال','شمس','صدى']);
  return `<section lang="${t('en','ar')}">
  <header class="text-center mb-4">
    <span class="badge badge-primary mb-3">${t('Studio collection','مجموعة الاستوديو')}</span>
    <h2 class="display-5">${t('Sticker shelf','مكتبة الملصقات')}</h2>
    <p class="lead">${t('Six variations on two very important shapes.','ستة تصاميم لشكلين أساسيين.')}</p>
  </header>
  <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
${titles.map((title, i) => `    <div class="col">
      <article class="card overflow-hidden h-100">
        <div class="sl-scene rounded-0 bg-${colors[i]}-subtle" style="min-height: 13rem">
          <img src="%ROOT%demo/${artNames[i]}.webp" width="128" alt="" style="filter: hue-rotate(${i*46}deg); rotate: ${i % 2 ? -8 : 12}deg">
        </div>
        <div class="card-body hstack gap-2 flex-wrap">
          <h3 class="h5 mb-0 me-auto">${title}</h3>
          ${toggleButton('heart',t('Like','إعجاب'),'outline-danger')}
        </div>
      </article>
    </div>`).join('\n')}
  </div>
</section>`;
}
template('album', 'A responsive sticker collection with a favorite toggle on each card.', album(false));

template('pricing', 'A plan comparison with a featured tier and expandable billing answers.',
  `<header class="text-center mb-4">
  <h2 class="display-4">Pick your <span class="sl-gradient-text">glow level.</span></h2>
  <p class="lead">Monthly Orbit plans, priced in imaginary dollars.</p>
</header>
<div class="row g-3 row-cols-1 row-cols-lg-3">
${[
  ['Starter',0,'20 prompts','One private album','Sign in','sign-in'],
  ['Creator',12,'2,000 prompts','Unlimited albums','Review checkout','checkout'],
  ['Studio',49,'10 shared workspaces','Team analytics','Preview analytics','dashboard']
].map(([name, cost, first, second, label, url], i) => `  <div class="col">
    <article class="card card-body p-4 h-100${i===1?' border-primary border-2 shadow-lg':''}">
      <h3 class="h4">${name} ${i===1?'<span class="badge badge-primary">Popular</span>':''}</h3>
      <p><strong class="display-5">$${cost}</strong> / month</p>
      <ul class="list-unstyled mb-4">
        <li>${icon('check',16)} ${first}</li>
        <li>${icon('check',16)} ${second}</li>
      </ul>
      <div class="mt-auto">${cta(url,label,i===1?'primary':'outline-primary')}</div>
    </article>
  </div>`).join('\n')}
</div>
<details class="sl-glass mt-4 p-3">
  <summary class="fw-bold">Will I be charged?</summary>
  <p class="mt-2 mb-0">No. The example checkout runs entirely in this page.</p>
</details>`);

function checkout(rtl) {
  const t = localize(rtl);
  return `<section lang="${t('en','ar')}" class="row g-4 justify-content-center">
  <div class="col-lg-6">
    <form class="needs-validation sl-glass p-4" autocomplete="off" onsubmit="event.preventDefault(); if (this.checkValidity()) Slop.show('#receipt')">
      <h2 class="h3">${t('Review your plan','مراجعة خطتك')}</h2>
      <p class="text-body-secondary">${t('Use sample details. Nothing leaves this page.','استخدم بيانات تجريبية. لن تُرسل معلوماتك.')}</p>
      <label class="form-label" for="workspace">${t('Workspace','مساحة العمل')}</label>
      <input id="workspace" class="form-control" placeholder="${t('Studio 42','استوديو ٤٢')}" required>
      <div class="invalid-feedback">${t('Enter a workspace name.','أدخل اسم مساحة العمل.')}</div>
      <label class="form-label mt-3" for="contact">${t('Billing email','البريد الإلكتروني')}</label>
      <input id="contact" type="email" class="form-control" value="demo@example.com" dir="ltr" required>
      <div class="invalid-feedback">${t('Enter a valid email address.','أدخل بريدًا إلكترونيًا صالحًا.')}</div>
      <label class="form-label mt-3" for="delivery">${t('Monthly report','التقرير الشهري')}</label>
      <select id="delivery" class="form-select">
        <option>${t('Email summary','ملخص بالبريد')}</option><option>${t('Dashboard only','لوحة التحكم فقط')}</option>
      </select>
      <label class="form-check my-3">
        <input class="form-check-input" type="checkbox" required>
        ${t('I understand this is a simulation.','أفهم أن هذه محاكاة.')}
      </label>
      <button class="btn btn-primary w-100">${icon('lock',16)} ${t('Complete demo order','إتمام الطلب التجريبي')}</button>
    </form>
  </div>
  <aside class="col-lg-4">
    <div class="card card-body p-4">
      <div class="hstack gap-2 mb-3">${art('sparkle',40)} <strong>${t('Orbit Creator','أوربت للمبدعين')}</strong></div>
      <p class="hstack justify-content-between">${t('One month','شهر واحد')} <bdi>$12</bdi></p>
      <div class="hstack border-top pt-3 justify-content-between"><strong>${t('Due in demo','إجمالي المحاكاة')}</strong> <bdi>$12</bdi></div>
    </div>
  </aside>
  ${modal('receipt',t('Demo complete','اكتملت المحاكاة'), t('Your practice order is complete. No payment was taken.','اكتمل طلبك التجريبي. لم يتم تحصيل أي رسوم.'), t('Close','إغلاق'))}
</section>`;
}
template('checkout','Client-side validation, an order summary and a simulated purchase without a payment service.',checkout(false));

template('product','A launch page combines a compact header, a focused hero and three product features.',
  wrap(`<header class="navbar">${brand}<nav class="nav">${navLinks}</nav></header>
${hero}
${features}
${footer}`));

template('cover','A single-screen invitation that adapts to the viewport height.',
  `<section class="sl-aurora d-flex flex-column align-items-center text-center justify-content-between gap-4 rounded-5 p-4" style="min-height: 70dvh">
  ${brand}
  <div>
    ${art('sparkle',100)}
    <h2 class="display-3 my-3">Meet the <span class="sl-gradient-text">glow club.</span></h2>
    <p class="lead">A tiny space for extremely shiny things.</p>
    ${cta('album','Enter the gallery')}
  </div>
  <small class="text-body-secondary">An Orbit Studio exhibition</small>
</section>`);

function showcase(rtl) {
  const t = localize(rtl);
  const slides = t(['Instant ideas','Limitless sparkle','Meet your copilot'],['أفكار فورية','بريق بلا حدود','رفيقك الذكي']);
  return `<section id="tour" class="carousel carousel-fade" aria-label="${t('Studio tour','جولة الاستوديو')}" lang="${t('en','ar')}">
  <div class="carousel-inner">
${slides.map((title, i) => `    <article class="carousel-item${i===0?' active':''}">
      <div class="sl-scene bg-${colors[i]}-subtle px-5 py-5" style="min-height: 23rem">
        <div>
          ${art(i===1?'sparkle':'robot',132)}
          <h2 class="display-6 mt-3">${title}</h2>
          ${link((i===1?'album':'dashboard') + (rtl?'-rtl':''), t('Explore','استكشف'), 'fw-bold')}
        </div>
      </div>
    </article>`).join('\n')}
  </div>
  <button class="carousel-control-prev" data-bs-target="#tour" data-bs-slide="prev" aria-label="${t('Previous','السابق')}"></button>
  <button class="carousel-control-next" data-bs-target="#tour" data-bs-slide="next" aria-label="${t('Next','التالي')}"></button>
  <div class="carousel-indicators">
    ${slides.map((title,i)=>`<button class="${i===0?'active':''}" data-bs-target="#tour" data-bs-slide-to="${i}" aria-label="${title}"></button>`).join('\n    ')}
  </div>
</section>`;
}
template('carousel','A three-slide studio tour controlled by arrows, indicators, keyboard or swipe.',showcase(false));

function blog(rtl) {
  const t = localize(rtl);
  return `<article class="vstack gap-4" lang="${t('en','ar')}">
  <header class="text-center">
    <p class="text-uppercase text-body-secondary fw-bold mb-2">${t('Orbit Journal','مجلة أوربت')}</p>
    <h2 class="display-4">${t('A little less sparkle','بريق أقل قليلاً')}</h2>
    <p class="text-body-secondary">${t('Studio notes · 2 min read','ملاحظات الاستوديو · دقيقتان للقراءة')}</p>
  </header>
  <div class="row justify-content-center g-4">
    <div class="col-lg-7">
      <figure>
        <div class="sl-scene bg-primary-subtle">${art('sparkle',130)}</div>
        <figcaption class="figure-caption mt-2">${t('One of the seventeen stars on our first screen.','نجمة من سبع عشرة نجمة على شاشتنا الأولى.')}</figcaption>
      </figure>
      <p class="lead">${t('When everyone asked where the Save button was, we knew the stars had won.','عندما سأل الجميع عن زر الحفظ، عرفنا أن النجوم قد فازت.')}</p>
      <h3>${t('The second draft','المسودة الثانية')}</h3>
      <p>${t('We removed sixteen stars. We moved the last one next to the primary action, kept its label visible and put the rest of the controls back on a quiet surface.','أزلنا ست عشرة نجمة. وضعنا الأخيرة بجوار الإجراء الرئيسي وأبقينا اسمه واضحًا، ثم أعدنا بقية الأزرار إلى خلفية هادئة.')}</p>
      <blockquote class="blockquote">${t('One good highlight beats seventeen competing ones.','إشارة واحدة واضحة أفضل من سبع عشرة إشارة متنافسة.')}</blockquote>
    </div>
    <aside class="col-lg-3">
      <div class="card card-body">
        <h3 class="h5">${t('From the studio','من الاستوديو')}</h3>
        ${link(rtl?'album-rtl':'album',t('Open sticker shelf','استعرض الملصقات'),'mb-2')}
        ${link(rtl?'carousel-rtl':'carousel',t('Take the tour','شاهد الجولة'),'')}
      </div>
    </aside>
  </div>
</article>`;
}
template('blog','An editorial layout with a cover image, quote and related links.',blog(false));

function dashboard(rtl) {
  const t = localize(rtl);
  const metrics = t(['Prompts','Images','Exports'], ['الطلبات','الصور','التصدير']);
  const items = t(['Brand update','Launch email','Studio deck'], ['تحديث الهوية','رسالة الإطلاق','عرض الاستوديو']);
  return `<section lang="${t('en','ar')}" class="row g-4">
  <aside class="col-lg-3">
    <div class="sl-glass p-3">
      <div class="hstack gap-2 mb-3">${art('robot',44)}<strong>${t('Orbit Studio','استوديو أوربت')}</strong></div>
      ${sideMenu(rtl)}
    </div>
  </aside>
  <div class="col-lg-9">
    <header class="hstack gap-3 flex-wrap justify-content-between mb-3">
      <h2 class="h3 mb-0">${t('This week','هذا الأسبوع')}</h2>
      ${cta(rtl?'album-rtl':'album',t('View gallery','عرض المعرض'))}
    </header>
    <div class="row row-cols-1 row-cols-sm-3 g-3 mb-4">
${metrics.map((title,i)=>`      <div class="col">
        <div class="card card-body">
          <span class="text-body-secondary">${title}</span>
          <strong class="fs-2">${[820,376,142][i]}</strong>
          <div class="progress" role="progressbar" aria-label="${title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${[82,65,42][i]}">
            <div class="progress-bar bg-${colors[i]}" style="width: ${[82,65,42][i]}%"></div>
          </div>
        </div>
      </div>`).join('\n')}
    </div>
    <h3 class="h5">${t('Recent projects','المشاريع الأخيرة')}</h3>
    <div class="table-responsive">
      <table class="table table-hover">
        <thead><tr><th>${t('Name','الاسم')}</th><th>${t('Owner','المسؤول')}</th><th>${t('Stage','المرحلة')}</th></tr></thead>
        <tbody>
${items.map((name,i)=>`          <tr><th scope="row">${name}</th><td>${t(['Lee','Alex','Maya'],['لي','أليكس','مايا'])[i]}</td><td><span class="badge badge-${['success','warning','primary'][i]}">${t(['Live','Review','Draft'],['منشور','مراجعة','مسودة'])[i]}</span></td></tr>`).join('\n')}
        </tbody>
      </table>
    </div>
  </div>
</section>`;
}
template('dashboard','A responsive workspace with summary metrics, progress indicators and a project table.',dashboard(false));

template('sign-in','A local sign-in simulation with a demo code, floating labels and validation feedback.',
  `<div class="sl-aurora sl-scene py-5 px-2">
  <form class="card card-body needs-validation text-start p-4" autocomplete="off" onsubmit="event.preventDefault(); if (this.checkValidity()) Slop.show('#signed-in')">
    <header class="text-center mb-3">
      ${art('robot',84)}
      <h2 class="h3 mt-2">Welcome back</h2>
      <p class="text-body-secondary mb-0">Use demo code <strong>424242</strong> to enter.</p>
    </header>
    <div class="form-floating mb-3">
      <input class="form-control" type="email" id="demo-email" value="demo@example.com" placeholder="Email" readonly>
      <label for="demo-email">Demo account</label>
    </div>
    <div class="form-floating mb-3">
      <input class="form-control" id="demo-code" inputmode="numeric" maxlength="6" pattern="424242" placeholder="Code" required>
      <label for="demo-code">Demo code</label>
      <div class="invalid-feedback">Use 424242 for this simulation.</div>
    </div>
    <button class="btn btn-primary">Sign in ${icon('arrow')}</button>
  </form>
</div>
${modal('signed-in','Signed in to the demo', `<p>No credentials were sent.</p>${cta('dashboard','Open the dashboard')}`)}`);

const pinnedFooter = navigation => `<div class="vstack gap-4 p-3 rounded border" style="min-height: 72dvh">
  ${navigation ? `<nav class="navbar">${brand}<div class="nav">${navLinks}</div></nav>` : ''}
  <section class="flex-grow-1 p-3">
    <h2 class="display-6">Short page, grounded footer.</h2>
    <p class="lead">The content above this footer takes up any spare height.</p>
    <details>
      <summary>Show a longer example</summary>
      <div class="my-4">${features}</div>
    </details>
  </section>
  ${footer}
</div>`;
template('sticky-footer','A flex column positions the footer at the bottom of a short page.', pinnedFooter(false));
template('sticky-footer-navbar','Add responsive navigation above a flexible body and bottom-aligned footer.', pinnedFooter(true));
template('jumbotron','An oversized campaign banner with feature panels and a site footer.', wrap(`${banner}
${features}
${footer}`));

export default pages;
