import { layout, preview, labels, route, doc, symbol, pathFor, escape, repo, cdn } from './layout.mjs'
import { icon, paths } from '../src/icons.mjs'

const heading = (eyebrow,title,intro) => `<div class="mb-5">
  <span class="badge rounded-pill px-3 py-2 mb-3">${icon('sparkles',15)} ${eyebrow}</span>
  <h1 class="display-4">${title}</h1>
  <p class="lead mb-0" style="max-width:44rem">${escape(intro)}</p>
</div>`
const docsButton = `<a class="btn btn-primary btn-lg" href="${doc('getting-started/introduction')}">Get started ${icon('arrow')}</a>`
const primaryURL = cdn + 'slop.css'
function tray(path, name, glyph, shade, body) {
  return `<div class="col"><article class="card h-100"><div class="card-body p-lg-4">
  <h3 class="card-title mb-4"><a class="hstack gap-2 text-decoration-none text-body" href="${doc(path)}">
    <span class="sl-tile bg-${shade}-subtle text-${shade}-emphasis">${icon(glyph,22)}</span>
    ${name} <span class="ms-auto text-body-secondary">${icon('external',17)}</span>
  </a></h3>
  ${body}
  </div></article></div>`
}
export function home() {
  const description = 'A delightfully overdesigned UI library with 24 components, responsive utilities, and zero dependencies.'
  return layout({title:'Instant AI slop',description, home:true,theme:'sl-aurora',body:`
  <main id="main" class="sl-frame">
    <section class="sl-hero">
      <div class="sl-hero-art" aria-hidden="true">
        <img src="demo/sparkle.webp" alt=""><img src="demo/robot.webp" alt=""><i></i><i></i><i></i><i></i><i></i><i></i>
      </div>
      <a class="badge rounded-pill text-decoration-none py-2 px-3" href="${doc('getting-started/bootstrap')}">${icon('sparkles',16)} Bootstrap 5.3 compatible ${icon('chevron',14)}</a>
      <h1 class="sl-hero-title">Instant <span class="sl-gradient-text">AI slop.</span></h1>
      <p class="lead">${description}</p>
      <div class="hstack gap-2 gap-sm-3 justify-content-center flex-wrap">
        ${docsButton}
        <a class="btn btn-light btn-lg border" href="${doc('getting-started/download')}">${icon('download')} Download</a>
      </div>
    </section>
    <section>
      <div class="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-4">
        <h2 class="h3 mb-0">Component showcase</h2>
        <a class="icon-link icon-link-hover fw-semibold text-decoration-none" href="${route('docs/components')}">View all 24 ${icon('arrow')}</a>
      </div>
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        ${tray('components/buttons','Buttons','pointer','primary',`<div class="vstack gap-3">
          <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#magic">${icon('sparkles',18)} Generate magic</button>
          <button class="btn btn-outline-primary" data-bs-toggle="popover" data-bs-title="Absolutely!" data-bs-content="Let’s dive into a world of limitless possibilities.">${icon('chat',18)} Ask AI</button>
          <button class="btn btn-light" disabled>Coming soon</button></div>`)}
        ${tray('forms/overview','Form inputs','form','info',`<label class="form-label" for="prompt">Your prompt</label>
          <input id="prompt" class="form-control mb-3" placeholder="Make it pop…" maxlength="200">
          <label class="form-label" for="model">AI model</label>
          <select class="form-select" id="model"><option>SlopGPT-4o</option><option>Claude Slopnet</option><option>Gemini Ultra Slop</option></select>`)}
        ${tray('components/badge','Badges & alerts','tag','danger',`<div class="d-flex flex-wrap gap-2 mb-3">
          <span class="badge rounded-pill">✦ AI Powered</span><span class="badge badge-success rounded-pill">● Live</span><span class="badge badge-danger rounded-pill">Pro</span>
          </div>
          <div class="alert alert-success d-flex align-items-center gap-2 small p-3">${icon('check',18)} Slop applied successfully!</div>
          <div class="alert alert-primary d-flex align-items-center gap-2 small p-3">${icon('info',18)} You are out of free tokens.</div>`)}
        ${tray('components/progress','Progress','sliders','warning',`<label class="form-label" for="sampler">Slop level</label>
          <input class="form-range mb-3" id="sampler" value="85" type="range">
          <p>AI saturation <output class="float-end text-primary-emphasis" id="percent" for="sampler">85%</output></p>
          <div class="progress" role="progressbar" aria-label="AI saturation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="85"><div id="saturation" class="progress-bar" style="width:85%"></div></div>`)}
        ${tray('components/navs-tabs','Tabs','layers','primary',`<div class="nav nav-pills mb-3" role="tablist">
          <button class="nav-link active" id="ai-tab" data-bs-toggle="tab" data-bs-target="#ai-pane" role="tab" aria-controls="ai-pane" aria-selected="true">AI</button>
          <button class="nav-link" id="human-tab" data-bs-toggle="tab" data-bs-target="#human-pane" role="tab" aria-controls="human-pane" aria-selected="false">Human</button>
          </div>
          <div class="tab-content"><div id="ai-pane" class="tab-pane active show" role="tabpanel" aria-labelledby="ai-tab">Revolutionize your productivity with a cutting-edge hydration solution.</div>
          <div id="human-pane" class="tab-pane" role="tabpanel" aria-labelledby="human-tab">Drink some water.</div></div>`)}
        ${tray('components/accordion','Accordion','list','success',`<div class="accordion" id="faq">${[
          ['Does this call an AI?','No. The gradients do all the heavy lifting.'],
          ['Using Bootstrap already?',`<a href="${doc('getting-started/bootstrap')}">Swap your CSS URL</a> and keep your markup.`],
          ['No classes in your HTML?',`Try the separate <a href="${doc('getting-started/drop-in')}">drop-in theme</a>.`]
        ].map(([q,a],i)=>`<div class="accordion-item"><h4 class="accordion-header"><button class="accordion-button collapsed py-2 small" data-bs-toggle="collapse" data-bs-target="#faq-${i}" aria-expanded="false" aria-controls="faq-${i}">${q}</button></h4><div id="faq-${i}" data-bs-parent="#faq" class="accordion-collapse collapse"><div class="accordion-body">${a}</div></div></div>`).join('')}</div>`)}
      </div>
    </section>
    <section class="mt-5 pt-4">
      <h2>Already using Bootstrap?</h2>
      <p>Keep your classes and JavaScript. <a href="${doc('getting-started/bootstrap')}">Replace the Bootstrap 5.3 stylesheet</a> with this link.</p>
      ${preview({code:`<link rel="stylesheet" href="${primaryURL}">`})}
    </section>
    <section class="mt-5 pt-4">
      <h2 id="drop-in" class="sl-anchor">Standalone <span class="text-nowrap">drop-in</span> framework</h2>
      <p>Working with plain HTML? The original SlopUI stylesheet gives headings a gradient, wraps articles in frosted glass and adds sparkles to buttons. No classes or JavaScript required.</p>
      <p>Use <code>slop-dropin.css</code> on its own. Paste this link at the end of your <code>&lt;head&gt;</code>, after any existing styles.</p>
      ${preview({code:`<link rel="stylesheet" href="${cdn}slop-dropin.css">`})}
      <div class="d-flex align-items-center flex-wrap gap-3">
        <a class="btn btn-outline-primary" href="${doc('getting-started/drop-in')}">Explore Drop-in mode ${icon('arrow',18)}</a>
        <a class="icon-link" href="%ROOT%example.html">See the plain HTML demo ${icon('external',16)}</a>
      </div>
    </section>
  </main>
  <dialog class="modal" id="magic" aria-labelledby="magic-title">
    <div class="modal-header"><h2 id="magic-title">Fresh slop</h2><button class="btn-close" aria-label="Close" data-bs-dismiss="modal"></button></div>
    <div class="modal-body text-center">
      <img width="86" src="demo/robot.webp" alt="">
      <p class="my-3" data-pitch></p>
      <small class="text-body-secondary" data-credit></small>
    </div>
  </dialog>`})
}

const componentIcons = ['list','alert','tag','chevron','pointer','grid','layout','image','close','down','menu','list','box','layout','layers','book','arrow','type','chat','sliders','search','refresh','bell','info']
function tile(href,name,glyph,i=0) {
  const tone = ['primary','info','danger','success','warning','secondary'][i%6]
  return `<div class="col"><a class="sl-link-card h-100" href="${href}"><span class="sl-tile bg-${tone}-subtle text-${tone}-emphasis">${glyph}</span>${escape(name)}${icon('chevron',16)}</a></div>`
}
const grid = tiles => `<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">${tiles.join('')}</div>`

export function directory(pages,group) {
  const items = group ? pages.filter(p=>p.group===group) : []
  const components = group==='components'
  const title = labels[group] || 'Documentation'
  const description = components ? 'Explore 24 component families. Each guide includes live previews, variants and copyable HTML.' :
    group ? `Browse ${items.length} ${title.toLowerCase()} guides with markup and usage notes.` : 'From a first stylesheet to a complete interface. Choose a guide or search for a class.'
  const tiles = group ? items.map((p,i)=>tile(doc(pathFor(p)),p.title,components?icon(componentIcons[i]):symbol(p.group),i)) :
    Object.entries(labels).map(([key,name],i)=>tile(route('docs/'+key),name,symbol(key),i))
  return layout({title,description,theme:'sl-aurora',active:components?'Components':'Docs',body:`<main class="sl-frame py-5" id="main">
    ${heading('slop.css',title,description)}
    ${grid(tiles)}
    <div class="mt-5">${docsButton}</div>
  </main>`})
}

export function exampleIndex(examples) {
  const description = 'Working page templates and smaller patterns, each with its own HTML source.'
  const groups = [...new Set(examples.map(p=>p.group))]
  return layout({title:'Examples', active:'Examples', theme:'sl-aurora',description,body:`<main class="sl-frame py-5" id="main">
    ${heading('Built with slop.css','Examples',description)}
    <nav class="nav">${groups.map(g=>`<a class="nav-link" href="#${g}">${g}</a>`).join('')}</nav>
    ${groups.map(g=>`<section class="mt-5"><h2 id="${g}" class="sl-anchor h3">${g}</h2>${grid(examples.filter(p=>p.group===g).map((p,i)=>tile(route('examples/'+p.slug),p.title,icon(componentIcons[i%24]),i)))}</section>`).join('\n')}
  </main>`})
}

export function examplePage(page) {
  return layout({title:page.title+' example', active:'Examples',description:page.intro,body:`
  <main class="sl-frame py-5" id="main">
    <a class="icon-link mb-3" href="${route('examples')}">${icon('back')} All examples</a>
    <div class="hstack justify-content-between flex-wrap gap-3">
      <h1 class="mb-0">${escape(page.title)}</h1>
      <a href="#source" class="btn btn-outline-primary">${icon('code')} View HTML</a>
    </div>
    <p class="lead mt-3">${escape(page.intro)}</p>
    <div class="py-5"${page.rtl?' dir="rtl"':''}>${page.body}</div>
    <h2 class="sl-anchor h3" id="source">Example source</h2>
    <p>Load <a href="${doc('getting-started/download')}">slop.css</a> before using this HTML.${/Slop\.|data-bs-(toggle|dismiss|slide|ride|spy)|needs-validation/.test(page.body) ? ` This example uses <a href="${doc('getting-started/javascript')}">slop.js</a> for interaction. Use only one JavaScript runtime.` : ''}</p>
    ${preview({code:page.rtl?`<div dir="rtl">\n${page.body}\n</div>`:page.body})}
  </main>`})
}

export function icons() {
  const description = 'Click an icon to copy its inline SVG. Everything inherits the current text color.'
  return layout({title:'Icons', description, active:'Icons',theme:'sl-aurora',body:`<main class="sl-frame py-5" id="main">
    ${heading('SVG collection','Icons',description)}
    <div class="d-flex flex-wrap align-items-center gap-3 mb-4">
      <input id="icon-filter" class="form-control" style="max-width:20rem" type="search" placeholder="Filter icons" aria-label="Filter icons">
      <span class="text-body-secondary" id="icon-count" aria-live="polite">${Object.keys(paths).length} icons</span>
      <a class="btn btn-primary ms-auto" href="%ROOT%slop-icons.svg" download>${icon('download')} Download sprite</a>
    </div>
    <div class="sl-icon-grid">${Object.keys(paths).map(key=>`<button class="sl-link-card" data-icon="${key}" aria-label="Copy ${key} SVG">${icon(key,28)} <span>${key}</span></button>`).join('')}</div>
    <p class="mt-4"><a href="${doc('extend/icons')}">Use the SVG sprite</a></p>
  </main>`})
}

export function notes(versions=false) {
  const title = versions ? 'Versions' : 'Project notes'
  const description = versions ? 'Choose a build or check the source history.' : 'Updates from the slop.css project.'
  return layout({title,description,theme:'sl-aurora',active:versions?'':'Blog',body:`<main class="sl-frame py-5" id="main">
  ${heading('slop.css',title,description)}
  <article class="card mb-4 p-4">
    <h2>${versions?'1.0.0 · Component library':'One URL, 2,026 class names'}</h2>
    <p>Slop now uses the public class names of Bootstrap 5.3.9. We checked the compiled selectors against a <a href="%ROOT%reference/classes.txt">list of 2,026 class names</a> and tested standard interactive markup with both JavaScript runtimes, one at a time.</p>
    ${versions ? `<a href="${doc('getting-started/download')}">Download the library →</a>` : `<a href="${doc('getting-started/bootstrap')}">Read the CSS swap guide →</a>`}
  </article>
  <article class="card p-4">
    <h2>${versions?'Classless build':'Where the original theme went'}</h2>
    <p>The first version styled tags like <code>article</code> and <code>button</code> directly. We moved it to <code>slop-dropin.css</code> so the main library could style components selectively.</p>
    ${versions ? '<a href="%ROOT%slop-dropin.css" download>Download slop-dropin.css →</a>' : `<a href="${doc('getting-started/drop-in')}">Try the classless theme →</a>`}
  </article>
  <p class="mt-4"><a href="${repo}/commits/main/">See changes on GitHub</a></p>
  </main>`})
}
