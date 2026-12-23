import { icon } from '../src/icons.mjs'
import { readFileSync } from 'node:fs'

export const repo = 'https://github.com/hirusha-adi/slop.css'
export const site = 'https://hirusha-adi.github.io/slop.css/'
export const cdn = 'https://cdn.jsdelivr.net/gh/hirusha-adi/slop.css@main/'
export const inventory = JSON.parse(readFileSync(new URL('../reference/topics.json',import.meta.url)))
export const labels = {
  'getting-started':'Getting started', customize:'Customize', layout:'Layout', content:'Content', forms:'Forms',
  components:'Components', helpers:'Helpers', utilities:'Utilities', extend:'Extend', about:'About', migration:'Migration'
}
const symbols = ['zap','sliders','layout','type','form','layers','heart','box','plus','info','refresh']
export const symbol = group => icon(symbols[Object.keys(labels).indexOf(group)] || 'sparkles', 18)
export const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const slugify = str => str.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const route = path => '%ROOT%' + (path ? path + '/' : '') + 'index.html'
export const pathFor = p => p.group === 'migration' ? 'migration' : p.group + '/' + p.slug
export const doc = path => route('docs/' + path)
export const brand = `<a class="sl-brand" href="${route('')}"><img src="%ROOT%demo/logo.svg" alt="">slop.css</a>`
const github = `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.11.8-.25.8-.56v-2.2c-3.25.7-3.93-1.38-3.93-1.38-.54-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.78 2.74 1.27 3.4.98.1-.75.4-1.27.74-1.56-2.58-.29-5.3-1.3-5.3-5.75 0-1.27.46-2.32 1.2-3.13-.12-.29-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.87 0c2.22-1.51 3.2-1.2 3.2-1.2.64 1.6.24 2.79.12 3.08.75.81 1.2 1.86 1.2 3.13 0 4.47-2.72 5.45-5.32 5.74.42.36.8 1.07.8 2.16v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>`
const links = {
  Docs:'docs/getting-started/introduction', Components:'docs/components', Examples:'examples', Icons:'icons', Blog:'blog'
}
function nav(active) {
  return Object.entries(links).map(([name,path]) =>
    `<a class="nav-link" href="${route(path)}"${active===name?' aria-current="page"':''}>${name}</a>`).join('')
}

export function layout({title, description, body, active, theme='', rail='', home=false}) {
  const menuTitle = rail ? 'Browse docs' : 'Menu'
  return `<!doctype html>
<html lang="en" data-root="%ROOT%">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} · slop.css</title>
  <meta name="description" content="${escape(description).replaceAll('"','&quot;')}">
  <link rel="icon" href="%ROOT%demo/logo.svg">
  <script>try{const t=localStorage.getItem('slop-theme');if(t)document.documentElement.dataset.bsTheme=t}catch{}</script>
  <link rel="stylesheet" href="%ROOT%slop.css">
  <style>@font-face{font-family:Jakarta;src:url("%ROOT%demo/plus-jakarta-sans.woff2") format("woff2");font-weight:200 800;font-display:swap}:root{--bs-font:Jakarta,system-ui,sans-serif}</style>
  <script src="%ROOT%slop.js" defer></script>
  <script src="%ROOT%demo/search.js" defer></script>
  <script src="%ROOT%demo/docs.js" defer></script>
</head>
<body class="${theme}">
<a class="visually-hidden-focusable btn btn-primary position-absolute z-3" href="#main">Skip to content</a>
<header class="sl-topbar">
  <div class="${home?'sl-frame':'sl-wide'}">
    ${brand}
    <nav aria-label="Main" class="nav d-none d-lg-flex ms-3">${nav(active)}</nav>
    <div class="d-flex align-items-center gap-1 gap-lg-2 ms-auto">
      <button class="sl-search-btn" aria-label="Search docs" data-bs-toggle="modal" data-bs-target="#search-dialog">${icon('search',18)}<span class="d-none d-lg-inline">Search docs</span><kbd class="d-none d-xl-inline">Ctrl K</kbd></button>
      <a class="sl-icon-btn" href="${repo}" aria-label="GitHub repository">${github}</a>
      <button class="sl-icon-btn" id="theme" aria-label="Toggle dark mode">${icon('moon')}${icon('sun')}</button>
      <button class="sl-icon-btn d-lg-none" aria-label="${menuTitle}" data-bs-toggle="offcanvas" data-bs-target="#mobile-nav">${icon('menu')}</button>
    </div>
  </div>
</header>
<dialog class="offcanvas offcanvas-start" id="mobile-nav" aria-labelledby="menu-title">
  <div class="offcanvas-header"><h2 id="menu-title">${menuTitle}</h2><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close menu"></button></div>
  <div class="offcanvas-body">
    <nav class="nav mb-4" aria-label="Site navigation">${nav(active)}</nav>
    <div data-menu-rail></div>
  </div>
</dialog>
<dialog id="search-dialog" class="modal modal-dialog-scrollable" aria-labelledby="search-title">
  <div class="modal-header"><h2 id="search-title">Search slop.css</h2><button class="btn-close" data-bs-dismiss="modal" aria-label="Close search"></button></div>
  <div class="modal-body">
    <input class="form-control" type="search" id="query" placeholder="Find components, utilities, and examples…" aria-label="Search the documentation" autocomplete="off" autofocus>
    <nav class="vstack gap-1 pt-3" id="results" aria-label="Search results"></nav>
  </div>
</dialog>
${body}
<footer class="sl-frame border-top d-flex flex-wrap gap-3 align-items-center justify-content-between py-4 mt-5 small">
  ${brand}
  <nav class="hstack flex-wrap gap-3" aria-label="Footer">
    <a href="${route('docs')}">All docs</a>
    <a href="${doc('getting-started/download')}">Download</a>
    <a href="${doc('about/overview')}">About</a>
    <a href="${doc('about/license')}">MIT License</a>
    <a href="${route('versions')}">Versions</a>
    <a href="${repo}">GitHub</a>
  </nav>
</footer>
</body>
</html>
`
}

// Escape before highlighting so code samples never run inside the source viewer.
function highlight(source) {
  return escape(source).replace(/("[^"\n]*"|&lt;\/?[\w-]+|&gt;|[a-z-]+(?==))/gi, token =>
    token.startsWith('"') ? '<i>'+token+'</i>' : token.startsWith('&') ? '<b>'+token+'</b>' : '<em>'+token+'</em>')
}

export function preview({demo, code=demo, lang='html'}) {
  if (!code && !demo) return ''
  // Copied navigation should open rendered pages. Keep static assets on the CDN.
  const source = code.trim().replaceAll(/%ROOT%([\w./-]+)/g, (_, path) =>
    (path.endsWith('.html') ? site : cdn) + path)
  return `<div class="sl-preview">${demo ? '<div class="sl-preview-body">'+demo+'</div>':''}
  <div class="sl-preview-bar">${lang.toUpperCase()}<button class="sl-icon-btn" data-copy>${icon('copy',16)} <span>Copy</span></button></div>
  <pre class="sl-code"><code>${highlight(source)}</code></pre>
</div>`
}

export function sectionsHTML(sections) {
  return sections.map(section => `<section class="sl-section">
  <h2 id="${slugify(section.title)}">${escape(section.title)}</h2>
  ${section.text?'<p>'+section.text+'</p>':''}
  ${section.html || ''}
  ${preview(section)}
</section>`).join('\n')
}

function sidebar(pages, current) {
  return Object.entries(labels).map(([key,name]) => {
    const items = pages.filter(p=>p.group===key)
    if (!items.length) return ''
    return `<div class="sl-rail-group"><div class="sl-rail-title">${symbol(key)} ${name}</div>${items.map(p =>
      `<a href="${doc(pathFor(p))}" class="nav-link"${p===current?' aria-current="page"':''}>${escape(p.title)}</a>`).join('')}</div>`
  }).join('\n')
}

export function reference(page,pages) {
  const index = pages.indexOf(page)
  const rail = sidebar(pages, page)
  function pager(p, next) {
    if (!p) return ''
    return `<a href="${doc(pathFor(p))}" class="sl-link-card ${next?'ms-auto text-end':''}">
      ${next?'':icon('back')}<span><small class="d-block text-body-secondary">${next?'Next':'Previous'}</small>${escape(p.title)}</span>${next?icon('arrow'):''}</a>`
  }
  return layout({
    title: page.title+' · '+labels[page.group], description: page.intro,
    active:page.group==='components'?'Components':'Docs', rail,
    body: `<div class="sl-wide sl-reference">
    <nav class="sl-rail d-none d-lg-block" id="chapters" aria-label="Documentation">${rail}</nav>
    <main id="main">
      <div class="hstack gap-2 small fw-semibold text-body-secondary mb-3">
        <a href="${route('docs')}">Docs</a> ${icon('chevron',14)}
        <a href="${route('docs/'+page.group)}">${labels[page.group]}</a>
      </div>
      <h1>${escape(page.title)}</h1>
      <p class="lead">${escape(page.intro)}</p>
      ${sectionsHTML(page.sections)}
      <nav class="d-flex flex-wrap gap-3 mt-5" aria-label="Chapters">${pager(pages[index-1],false)}${pager(pages[index+1],true)}</nav>
    </main>
    <nav class="sl-rail d-none d-xl-block border-start" aria-label="On this page" id="outline">
      <div class="sl-rail-title">On this page</div>
      ${page.sections.map(s=>`<a class="nav-link" href="#${slugify(s.title)}">${escape(s.title)}</a>`).join('')}
    </nav>
  </div>`
  })
}
