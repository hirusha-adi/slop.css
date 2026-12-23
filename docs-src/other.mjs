import { readFileSync } from 'node:fs'
import { colors } from '../src/utilities.mjs'
import { icon } from '../src/icons.mjs'
import { doc, route, repo, inventory, escape } from './layout.mjs'

const pages = []
function add(path, intro, ...sections) {
  const [group, slug] = path.split('/')
  pages.push({group, slug, title:inventory.pages[path], intro, sections})
}
const css = (title, text, code) => ({title, text, code, lang:'css'})
const sample = (title, text, demo) => ({title, text, demo})
const chips = colors.map(tone=>`  <span class="badge text-bg-${tone}">${tone}</span>`).join('\n')
const modes = ['light','dark'].map(theme=>`  <article class="card p-4" data-bs-theme="${theme}">
    <h3 class="h5">${theme === 'light' ? 'Day shift' : 'Night shift'}</h3>
    <p class="text-body-secondary">This card has its own color scheme.</p>
    <span class="badge text-bg-success align-self-start">Online</span>
  </article>`).join('\n')
add('customize/overview','Adjust a single component, one section or the entire palette with CSS custom properties.',
  css('Set a starting point','Load your overrides after slop.css. Set the property where it is used, especially inside nested themes.',`:root {
  --bs-font: system-ui, sans-serif;
  --bs-radius: 1.65rem;
  --bs-gradient: linear-gradient(115deg, #5435df, #b71986);
}`),
  sample('Scope a change','A local property passes to descendants. These buttons use the same base class.',`<div class="hstack gap-3 flex-wrap">
  <button class="btn btn-primary">Default</button>
  <button class="btn btn-primary" style="--bs-gradient:linear-gradient(130deg,#13725e,#1555a1)">Ocean</button>
</div>`))
add('customize/sass','Use the compiled CSS alongside Sass, or compile only your own overrides.',
  {title:'Load in order',text:'The library ships CSS and a Node utility generator. It has no required Sass compiler or Sass variable imports. Include the compiled theme first.',code:`<link rel="stylesheet" href="slop.css">
<link rel="stylesheet" href="theme.css">`},
  {title:'Export Sass values',text:'Interpolate Sass values into custom properties. Compile this file with your existing Sass build.',lang:'scss',code:`$corner: 1.6rem;
$ink: #341969;
:root {
  --bs-radius: #{$corner};
  --bs-primary-text: #{$ink};
}`})
add('customize/options','Choose the smallest set of files that fits your project.',
  {title:'CSS only',text:'Use the main bundle for a grid, typography, forms and visual components. Keep the Bootstrap runtime on existing sites. Add slop.js on new sites when interactive controls are needed.',html:`<a href="${doc('getting-started/download')}">Download individual files</a>`},
  {title:'Build options',text:'The generator accepts responsive tiers, print rules, pseudo-classes and priority. Put a local utility in a separate stylesheet or extend the exports in src/utilities.mjs.',lang:'js',code:`import { utility } from './src/utilities.mjs'
const rule = utility({
  name: 'tracking',
  property: 'letter-spacing',
  values: { tight: '-.03em', airy: '.06em' },
  responsive: true,
  important: false
})`})
add('customize/color','The eight semantic colors include subtle backgrounds, matching borders and emphasis text.',
  sample('Tones','Use text and background pairs on labels, then test custom colors in both themes.',`<div class="d-flex flex-wrap gap-2">
${chips}
</div>`),
  sample('Soft surfaces','Use a matching foreground for tinted backgrounds.',`<div class="vstack gap-2">
${colors.map(c=>`  <div class="p-2 rounded border border-${c}-subtle bg-${c}-subtle text-${c}-emphasis">${c}</div>`).join('\n')}
</div>`),
  css('Custom palette','Set the RGB tuple too if using a translucent color in your own stylesheet.',`:root {
  --bs-primary: #6432ba;
  --bs-primary-rgb: 100, 50, 186;
  --bs-primary-text: light-dark(#5424b5, #b69bff);
}`))
add('customize/color-modes','Slop follows the system theme until a data-bs-theme attribute sets a preferred scheme.',
  sample('Mix color modes','Place the attribute on the root element to switch a page, or use it locally on sections and controls.',`<div class="vstack gap-3">
${modes}
</div>`),
  {title:'Change the page',text:'Remove the attribute to return to the OS setting. The theme button in this site saves its preference locally.',lang:'js',code:`const root = document.documentElement
root.dataset.bsTheme = 'dark'

// To follow the system again, run this line instead.
// root.removeAttribute('data-bs-theme')`})
add('customize/components','Change the appearance of one instance without affecting its neighbors.',
  sample('Button shape','Override a local custom property on a variant or an individual control.',`<button class="btn btn-primary" style="--bs-btn-border-radius: 50rem">Rounded</button>
<button class="btn btn-primary" style="--bs-btn-border-radius: .3rem">Square</button>`),
  css('Create a reusable variant','Add a class after the core component styles, then combine it with <code>.btn.btn-primary</code>.',`.btn.candy {
  --bs-gradient: linear-gradient(115deg, #6a2bba, #c61b70);
  --bs-btn-border-radius: 2rem;
}`))
add('customize/css-variables','Use global tokens to set a default look and local properties to tune component details.',
  {title:'Core variables',html:`<table class="table table-striped"><thead><tr><th>Variable</th><th>Controls</th></tr></thead><tbody>${Object.entries({'font':'Font stack','text':'Main text','muted':'Secondary text','bg':'Page canvas','surface':'Solid surfaces','glass':'Translucent surfaces','gradient':'Primary gradient','radius':'Large corners','radius-sm':'Small corners','border':'Divider color','shadow':'Card shadow','primary':'Accent color'}).map(([key,description])=>`<tr><td><code>--bs-${key}</code></td><td>${description}</td></tr>`).join('')}</tbody></table>`},
  css('Custom surface','Use the same values to build a surface that changes with the theme.',`.workspace {
  background: var(--bs-glass);
  border: 1px solid var(--bs-border);
  box-shadow: var(--bs-shadow);
  border-radius: var(--bs-radius);
}`))
add('customize/optimize','Reduce delivery cost without losing the states your components depend on.',
  {title:'Choose modules',text:'Use the full bundle for an existing Bootstrap site. For a new small project, concatenate only the modules you need, with base first. Forms may also need component styles for buttons and dropdowns.',lang:'shell',code:'cat src/base.css src/content.css src/components.css > compact.css'},
  {title:'Measure your output',text:'Enable compression on your static host. When pruning unused classes, keep JavaScript states such as <code>show</code>, <code>collapsing</code>, <code>was-validated</code> and responsive variants.',lang:'shell',code:'gzip -c slop.css | wc -c'})
add('extend/approach','Build a new pattern from existing roles, utilities and theme variables.',
  sample('Compose a status tile','Use layout utilities for alignment, badges for state, and real text for the status.',`<section class="card p-3">
  <div class="d-flex align-items-center justify-content-between gap-2">
    <strong>Inference server</strong>
    <span class="badge text-bg-success">Available</span>
  </div>
  <p class="small text-body-secondary mt-2 mb-0">Region · Melbourne</p>
</section>`),
  sample('Slop extras','The library also includes optional glass, aurora, text gradient and documentation patterns. Their names start with <code>sl-</code> to avoid collisions with your own styles.',`<div class="sl-aurora rounded-4 p-4">
  <div class="sl-glass text-center p-4">
    <h3 class="sl-gradient-text">Vibes as a service</h3>
    <p class="mb-0">99.9% artificial.</p>
  </div>
</div>`))
add('extend/icons','Use Slop’s 48 original stroke icons as inline SVGs or download the sprite.',
  sample('Decorative icons',`<a href="${route('icons')}">Browse and copy icons</a>. Inline SVG takes its color from the surrounding text. Add an accessible label to an icon-only control.`,`<button class="btn btn-primary">${icon('sparkles')} Generate</button>`),
  {title:'External sprite',text:'Save <a href="%ROOT%slop-icons.svg" download>slop-icons.svg</a> next to your page. Use the symbol name after the hash and serve the files from the same origin.',code:`<svg width="24" height="24" aria-hidden="true">
  <use href="slop-icons.svg#heart"></use>
</svg>`})
add('about/overview','Slop began as a one-file joke about the look of AI-generated websites. It grew into a full component library.',
  {title:'The design',text:'Purple gradients, curved glass, glossy stickers and a gratuitous sparkle or two are the default. Responsive layouts and semantic controls keep the pages usable.'},
  {title:'The project',text:`The site runs on the same CSS and JS files that you can download. See the <a href="${repo}/tree/main/src">source modules</a>, <a href="${route('examples')}">examples</a> and <a href="${route('blog')}">project notes</a>.`})
add('about/team','Find the project owner, contributors and ways to give feedback.',
  {title:'Maintainer',html:`<a class="sl-link-card" href="https://github.com/hirusha-adi"><span class="sl-tile">${icon('user')}</span>@hirusha-adi ${icon('external')}</a>`},
  {title:'Contributors',text:`See the <a href="${repo}/graphs/contributors">live contributor list</a> on GitHub. To report a bug, include a minimal example, the browser version and a short description of what happened.`})
add('about/brand','Write the project name as slop.css. The dot is part of the name.',
  {title:'Logomark',html:`<div class="sl-glass p-4 d-flex align-items-center gap-3"><img width="72" src="%ROOT%demo/logo.svg" alt="Two violet sparkles"><a href="%ROOT%demo/logo.svg" download>Download SVG mark</a></div>`},
  {title:'Website art',text:`The floating robot and sparkle belong to the documentation site. They are optional for consumers of the library. See the <a href="${repo}/blob/main/demo/artwork.md">artwork prompts</a>.`})
const [licenseTitle, ...terms] = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8').trim().split(/\r?\n\r?\n/)
add('about/license',`The slop.css component library, standalone drop-in stylesheet and documentation are available under the ${licenseTitle}.`,
  {title:'Project code',text:'You can use, modify and distribute slop.css in personal and commercial projects. Include the copyright and permission notices in all copies or substantial portions of the software.',
    html:`<div class="d-flex flex-wrap align-items-center gap-3">
      <a class="btn btn-primary" href="%ROOT%LICENSE" download="LICENSE">${icon('download',18)} Download LICENSE</a>
      <a class="icon-link" href="${repo}/blob/main/LICENSE">View on GitHub ${icon('external',16)}</a>
    </div>`},
  {title:licenseTitle,html:`<div class="card"><div class="card-body">${terms.map(paragraph=>`<p>${escape(paragraph)}</p>`).join('\n')}</div></div>`},
  {title:'Third-party material',text:'The documentation site bundles Plus Jakarta Sans under the <a href="%ROOT%demo/plus-jakarta-sans-LICENSE.txt">SIL Open Font License 1.1</a>. The compatibility inventory uses names from <a href="https://getbootstrap.com/docs/5.3/">Bootstrap 5.3</a>. The framework does not load Bootstrap.'})
add('about/translations','The reference is written in English. The layout supports local text and right-to-left content.',
  {title:'Translate an example',text:'Keep selector names, IDs and code keywords intact. Translate accessible names, placeholders and validation messages along with the visible text.',demo:'<button type="button" class="btn btn-primary" lang="es">Crear proyecto</button>'},
  {title:'Check text direction',text:`Use the <a href="${doc('getting-started/rtl')}">RTL guide</a> and test longer strings at the smallest supported viewport. Translations can be proposed in the project issue tracker.`})
add('migration','Move from Bootstrap or from the original classless Slop stylesheet.',
  {title:'Bootstrap 5.3',text:`<a href="${doc('getting-started/bootstrap')}">Change the CSS URL</a>. Keep your class names, data attributes and existing Bootstrap bundle. Review any custom CSS that depends on exact padding, fonts or animation timings.`},
  {title:'Original classless theme',text:`To preserve the earlier behavior, change your local stylesheet filename to <code>slop-dropin.css</code>. When converting incrementally, keep the two styles on separate pages. See <a href="${doc('getting-started/drop-in')}">drop-in mode</a>.`,code:'<link rel="stylesheet" href="slop-dropin.css">'},
  {title:'New component markup',text:'Style only what you choose with the primary library. For example, give a primary action the button base class and a semantic variant.',demo:'<button class="btn btn-primary">Launch</button>'})
export default pages
