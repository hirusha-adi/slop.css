import { dropInGuide, dropInPath } from './drop-in.mjs'
import { readFileSync } from 'node:fs'
import { cdn, doc, route, repo, escape, inventory } from './layout.mjs'
import { icon } from '../src/icons.mjs'

const pages = []
function add(path, intro, ...sections) {
  const [group, slug] = path.split('/')
  pages.push({group, slug, title:inventory.pages[path], intro, sections})
}
const link = `<link rel="stylesheet" href="${cdn}slop.css">`
const script = `<script src="${cdn}slop.js" defer></script>`
const downloads = ['slop.css','slop.js','slop-icons.svg','slop-dropin.css']
const file = name => `<a href="%ROOT%${name}" download>${name}</a>`
const swap = `<a href="${doc('getting-started/bootstrap')}">swap your Bootstrap stylesheet</a>`
const boot = 'https://getbootstrap.com/docs/5.3/'
const boilerplate = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first gradient</title>
  ${link}
  ${script}
</head>
<body>
  <main class="container py-5">
    <h1>Hello, world!</h1>
    <button class="btn btn-primary" data-bs-toggle="button" aria-pressed="false">
      Sparkles
    </button>
  </main>
</body>
</html>`
const sample = readFileSync(new URL('../example.html',import.meta.url),'utf8')
  .replaceAll('slop-dropin.css','%ROOT%slop-dropin.css').replace('href="index.html"','href="%ROOT%index.html"')
const setup = {
  title:'Use the component library',
  text:'Load the stylesheet in the document head. Add the optional deferred script for menus, dialogs, tabs and other interactive examples. No package install is required.',
  code:link+'\n'+script
}
add('getting-started/introduction',
  'Slop is a CSS component library for building brilliantly overdesigned websites. Start with familiar Bootstrap 5.3 classes and add as much glow as you like.',
  {title:'Already using Bootstrap?',text:`You can ${swap} and keep your existing markup and Bootstrap JavaScript. For plain HTML without classes, see <a href="${doc('getting-started/drop-in')}">drop-in mode</a>.`},
  setup,
  {title:'Try your first component',text:'Combine a base class with a color or style variant. Use the button to switch between its active and inactive states.',demo:'<button type="button" class="btn btn-primary" data-bs-toggle="button" aria-pressed="false">Toggle sparkles</button>'},
  {title:'Starter page',text:`Save this document as <code>index.html</code>. To work offline, download ${file('slop.css')} and ${file('slop.js')} to the same folder and replace the CDN URLs with the filenames. Browse <a href="${route('docs/components')}">all 24 components</a> and <a href="${route('examples')}">complete examples</a>.`,code:boilerplate})
pages.push({group:'getting-started',slug:'bootstrap',title:'Replace Bootstrap CSS',
  intro:'Keep your Bootstrap 5.3 classes, layout and JavaScript. Replace the stylesheet URL to change the look of the entire site.',
  sections:[
    {title:'Change one URL',text:'Find the link that loads <code>bootstrap.css</code> or <code>bootstrap.min.css</code>. Replace its <code>href</code> with this URL. Leave application overrides after that link.',code:cdn+'slop.css',lang:'URL'},
    {title:'Complete link tag',text:`If your old link contains <code>integrity</code>, the hash belongs to the original file. Use a hash for your pinned Slop file instead. See <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity">how integrity checks work</a>. This example tracks the main branch. You can also self-host ${file('slop.css')}.`,code:link},
    {title:'Same classes, new look',text:'No class replacements or wrappers are needed. Here is an ordinary Bootstrap card rendered with this stylesheet.',demo:`<div class="card">
  <div class="card-body">
    <span class="badge text-bg-success">Online</span>
    <h3 class="card-title mt-3">Your dashboard</h3>
    <p class="card-text">Same markup. Significantly more purple.</p>
    <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#stats" aria-expanded="false" aria-controls="stats">Show stats</button>
    <div class="collapse mt-3" id="stats">
      <div class="alert alert-info mb-0">Tokens remaining · 42</div>
    </div>
  </div>
</div>`},
    {title:'Keep one JavaScript runtime', text:`Leave <a href="${boot}getting-started/javascript/">Bootstrap’s bundle</a> and existing plugin initialization in place on a Bootstrap site. Loading <code>slop.js</code> as well would run two handlers per click. For a new Slop project, you can use our <a href="${doc('getting-started/javascript')}">vanilla JS API</a> instead.`},
    {title:'What is covered?',text:`The build checks all <a href="%ROOT%reference/classes.txt">2,026 class names</a>, <a href="%ROOT%reference/elements.txt">51 native element names</a> and <a href="%ROOT%reference/properties.txt">449 CSS custom property names</a> against Bootstrap 5.3.9. Matching names do not guarantee identical behavior. Dimensions, spacing, colors and motion intentionally differ. Test your custom overrides, compiled Sass, plugins and responsive breakpoints. Bootstrap 4 and 6 use different markup and are outside this target.`}
  ]})
add('getting-started/download','Use the ready-made files directly or build a custom copy.',
  {title:'Choose your files',html:`<div class="list-group">${downloads.map((name,i)=>`<a class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" href="%ROOT%${name}" download><span><b>${name}</b><small class="d-block text-body-secondary">${['Component styles, grid and utilities','Optional component behaviors','48 SVG symbols','Optional classless theme'][i]}</small></span>${icon('download')}</a>`).join('')}</div>`},
  {title:'Local files',text:'Place the first two files alongside your HTML for a self-hosted installation.',code:'<link rel="stylesheet" href="slop.css">\n<script src="slop.js" defer></script>'},
  {title:'CDN',text:'These URLs follow the main branch. For a fixed build, substitute a full commit ID for <code>main</code> or download the files.',code:link+'\n'+script},
  {title:'Get the source',text:`<a href="${repo}/archive/refs/heads/main.zip">Download the repository as a ZIP</a> or clone and build with Node.js. The build uses no third-party packages.`,lang:'shell',code:`git clone ${repo}.git\ncd slop.css\nnpm run build`})
add('getting-started/contents','The library, documentation and optional theme are independent files.',
  {title:'Distribution',text:'The main stylesheet includes the reset, variables, responsive grid, components, forms, helpers and utilities. The optional JavaScript runs in a browser.',lang:'text',code:downloads.join('\n')},
  {title:'Source tree',text:'Edit CSS modules in <code>src/</code> and guide content in <code>docs-src/</code>. Utility rules are generated from a small set of scales. Build before committing changes.',lang:'text',code:'src/        CSS modules and generators\ndocs-src/   Documentation and example templates\nscripts/    Build and coverage checks\nreference/  Compatibility inventory\ndemo/       Site assets and interactions'})
add('getting-started/browsers-devices','Use a current browser with modern CSS and native dialog support.',
  {title:'Check capabilities',text:'Adaptive colors use <code>light-dark()</code> and <code>color-mix()</code>. Some relational styles use <code>:has()</code>. Check for support before targeting older embedded web views.',lang:'js',code:`CSS.supports('color', 'light-dark(black, white)') &&
CSS.supports('color', 'color-mix(in srgb, red, blue)') &&
CSS.supports('selector(:has(*))') &&
'showModal' in HTMLDialogElement.prototype`},
  {title:'Mobile viewport',text:'Keep browser zoom available. Try your page at 320px, with longer translated labels, and with enlarged text.',code:'<meta name="viewport" content="width=device-width, initial-scale=1">'})
add('getting-started/javascript','Slop’s optional browser script adds behavior through data attributes and the window.Slop API.',
  {title:'Load once',text:`Use this script on a new Slop site. For a styling-only change on an existing Bootstrap project, ${swap} and keep the original JavaScript instead.`,code:script},
  {title:'Data attributes',text:'Give each target a unique ID. A button can reference the ID with a CSS selector and expose its initial state to screen readers.',demo:`<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#reveal" aria-expanded="false" aria-controls="reveal">Reveal the secret</button>
<div id="reveal" class="collapse"><p class="mt-3">It was a linear gradient.</p></div>`},
  {title:'Methods and events',text:`Run this example after the deferred script loads, using the panel above. To close or toggle the panel, call <code>Slop.hide('#reveal')</code> or <code>Slop.toggle('#reveal')</code>.`,lang:'js',code:`document.querySelector('#reveal').addEventListener('sl:shown', event => {
  console.log(event.target, event.detail.trigger)
})
Slop.show('#reveal')`},
  {title:'Other controls',text:`Use <code>Slop.slide(element, 'next')</code> with a <a href="${doc('components/carousel')}">carousel element</a>. Call <code>Slop.refresh()</code> after inserting new component trees. Slop has its own API and events. Existing calls to <code>bootstrap.Modal</code> and other Bootstrap constructors still need Bootstrap JS.`},
  {title:'Lifecycle',text:'Listen for <code>sl:show</code>, <code>sl:shown</code>, <code>sl:hide</code>, <code>sl:hidden</code>, <code>sl:slide</code>, <code>sl:slid</code> and <code>sl:activate</code>. Cancel a show, hide or slide request with <code>event.preventDefault()</code>.'})
for (const [name, info, command] of [
  ['Webpack','Use a CSS rule with style-loader and css-loader in an existing webpack app. Alternatively copy the compiled files into your static assets and link them in the HTML template.','npx webpack --mode production'],
  ['Parcel','Put your entry script next to index.html. Point a module script at it so Parcel resolves the local CSS and JavaScript alongside the rest of your app.','npx parcel build index.html'],
  ['Vite','Use a module entry in index.html. Import the CSS before your app overrides. In server-rendered projects load the interactive script only in the browser.','npx vite build']
]) {
  add('getting-started/'+name.toLowerCase(),`Use the compiled Slop files in an existing ${name} project.`,
    {title:'Import locally',text:`${info} Put ${file('slop.css')} and ${file('slop.js')} in a <code>vendor</code> directory beside your entry module.`,lang:'js',code:`import './vendor/slop.css'\nimport './vendor/slop.js'`},
    ...(name==='Webpack'?[{title:'CSS loader rule',text:'If your project has no CSS pipeline, install the two loaders as dev dependencies and add this rule to module.rules.',lang:'js',code:String.raw`{ test: /\.css$/i, use: ['style-loader', 'css-loader'] }`}]:[]),
    {title:'Build and check',text:'Build the project and open its production output through your normal preview server. Confirm that the styles load only once.',lang:'shell',code:command},
    {title:'Smoke test',text:'Press the button and check that its state changes.',demo:'<button type="button" class="btn btn-primary" data-bs-toggle="button" aria-pressed="false">Toggle glow</button>'})
}
add('getting-started/accessibility','Use semantic controls and test with a keyboard, zoom and your chosen colors.',
  {title:'Useful names',text:'Name icon-only controls. Pair color changes with text so important messages remain clear without color.',demo:`<button class="btn btn-primary" aria-label="Add item">${icon('plus')}</button>
<span class="badge text-bg-success">Saved</span>`},
  {title:'Keyboard testing',text:'Tab through all controls, use arrows on tabs and menus, and press Escape to close dialogs. Make sure focus returns to the opener. Test the browser’s reduced-motion mode and your own contrast choices.',html:`<a href="${doc('helpers/visually-hidden')}">Build a keyboard skip link</a>`})
add('getting-started/rfs','Slop uses CSS clamp() for fluid heading sizes without a Sass dependency.',
  {title:'Responsive font sizes',text:'Resize the viewport. The display scale interpolates between minimum and maximum sizes. Use a real heading for document structure.',demo:'<h2 class="display-4">Liquid intelligence</h2>'},
  {title:'A custom scale',text:'Set relative limits and mix a viewport term with rem units to keep text responsive to user settings.',lang:'css',code:'.headline { font-size: clamp(2rem, 1.5rem + 3vw, 5rem); }'})
add('getting-started/rtl','Use one stylesheet for both writing directions.',
  {title:'Direction',text:'Set the language and direction on the document or a subtree. Logical spacing utilities move with the inline direction.',demo:`<div dir="rtl" lang="ar" class="d-flex gap-3 align-items-center">
  <strong>لوحة التحكم</strong><span class="badge text-bg-success ms-auto">متصل</span>
</div>`},
  {title:'Directional details',text:`Review arrow icons and mixed-direction numbers separately. See the <a href="${route('examples/dashboard-rtl')}">RTL dashboard</a> and <a href="${route('examples/checkout-rtl')}">checkout</a>.`})
add('getting-started/contribute','Test a change against the library and the pages that depend on it.',
  {title:'Local preview',text:'Clone the repository. Use a recent Node.js version and a local static server, or open index.html directly.',lang:'shell',code:'npm run build\nnpm test\npython -m http.server 8000'},
  {title:'Propose a change',text:`Edit source modules and rebuild. Include a small reproduction or before and after screenshots with viewport width, theme and browser. <a href="${repo}/issues">Open the issue tracker</a>.`})
pages.push({group:'getting-started',slug:'drop-in',title:'Drop-in mode',
  intro:'For plain HTML without component classes, try the separate classless stylesheet.',
  sections:[
    {title:'Link the optional theme',text:`Download ${file('slop-dropin.css')} and place it after your existing styles. It targets native HTML directly and works without JavaScript. Use it on its own. If you have Bootstrap classes, ${swap} instead.`,code:'<link rel="stylesheet" href="slop-dropin.css">'},
    {title:'Try the same HTML',text:'Toggle the theme in the frame or open the <a href="%ROOT%example.html">standalone example</a>.',html:`<div class="form-check form-switch mb-3"><input class="form-check-input" id="dropin-switch" type="checkbox" role="switch" checked><label for="dropin-switch">Slop mode</label></div><iframe title="Classless theme example" id="dropin-example" class="rounded-4 border w-100" height="550" srcdoc="${escape(sample).replaceAll('"','&quot;')}"></iframe>`},
    {title:'CSS Drop In Framework',text:`Follow the <a href="${doc(dropInPath)}">classless tutorial</a> to build a conference pass using the original SlopUI stylesheet. Try your own color mode and see what a few CSS overrides change.`},
    {title:'Choose a theme',text:'This standalone file keeps its own settings. Use <code>data-slop-theme</code> on the document root to force light or dark colors.',lang:'css',code:':root { --slop-radius: 1rem; --slop-sparkles: none; }'}
  ]})

pages.push(dropInGuide)
export default pages
