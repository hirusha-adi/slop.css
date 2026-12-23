import { cdn, doc, escape, repo } from './layout.mjs'

export const dropInPath = 'getting-started/css-drop-in-framework'
export const dropInLink = `<link rel="stylesheet" href="${cdn}slop-dropin.css">`
export const original = `${repo}/blob/a0ac725fdd8c156e9a33c73a9c80699a41bf7f85/slop.css`
export const pass = `<main>
  <h1>SlopCon</h1>
  <article>
    <mark>Keynote</mark>
    <h2>Adding AI to your toaster</h2>
    <p>11 am · Kitchen stage</p>
    <button popovertarget="pass">Show my pass</button>
    <div popover id="pass">
      <strong>Admit one human</strong>
      <p>Unlimited toast. Bring your own tokens.</p>
      <button popovertarget="pass" popovertargetaction="hide">Close</button>
    </div>
  </article>
</main>`

const overrides = `:root {
  --slop-radius: .5rem;
  --slop-sparkles: none;
  --slop-cta: linear-gradient(110deg, #115e59, #0369a1);
}`
const starter = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SlopCon pass</title>
  ${dropInLink}
</head>
<body>
${pass}
</body>
</html>`

// The site keeps its component CSS. Only this isolated, classless document changes.
export function passPreview(customize = false) {
  const local = starter.replace(cdn, '%ROOT%')
  const source = customize
    ? local.replace('</head>', `<style media="not all">${overrides}</style></head>`)
    : local
  return `<div class="sl-preview">
    <div class="sl-preview-body d-flex align-items-center flex-wrap gap-3">
      <div class="form-check form-switch mb-0">
        <input class="form-check-input" type="checkbox" role="switch" id="dropin-switch" checked>
        <label for="dropin-switch">Slop mode</label>
      </div>
      ${customize ? `<div class="form-check mb-0">
        <input class="form-check-input" type="checkbox" id="dropin-custom">
        <label for="dropin-custom">Custom CSS</label>
      </div>
      <select class="form-select form-select-sm w-auto ms-sm-auto" id="dropin-theme" aria-label="Preview color mode">
        <option value="auto">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>` : ''}
    </div>
    <iframe class="d-block border-0 border-top rounded-bottom-4 w-100" height="450"
      title="SlopCon pass with optional drop-in CSS" id="dropin-example"
      srcdoc="${escape(source).replaceAll('"','&quot;')}"></iframe>
  </div>`
}

export const dropInGuide = {
  group:'getting-started', slug:'css-drop-in-framework', title:'CSS Drop In Framework',
  intro:'Give plain HTML the original SlopUI treatment with one stylesheet. No class names, JavaScript or build tools required.',
  keywords:['classless','slop-dropin.css','SlopUI','drop-in framework','tutorial','plain HTML'],
  sections:[
    {title:'1. Link the stylesheet',text:`Paste this line at the end of <code>&lt;head&gt;</code>, after your usual styles. Reload the page. For an offline copy, <a href="%ROOT%slop-dropin.css" download>download slop-dropin.css</a>, put it beside your HTML and use <code>href="slop-dropin.css"</code>.`,code:dropInLink},
    {title:'2. Compare the same HTML',text:'Turn Slop mode off and on. The <code>article</code> becomes a glass card, <code>mark</code> becomes a badge and the heading gets a sparkle. Try <strong>Show my pass</strong> in both versions. The browser handles the popover.',html:passPreview(true)},
    {title:'3. Build your own pass',text:'Save this complete example as <code>pass.html</code> and open it in your browser. It already includes the link from step 1. Replace the talk title and venue, then reload.',code:starter},
    {title:'4. Add custom CSS',text:'Try <strong>Custom CSS</strong> in the preview. To keep the smaller corners, teal button and sparkle-free headings, add this rule to a <code>&lt;style&gt;</code> block after the link.',lang:'css',code:overrides},
    {title:'5. Pick a color mode',text:'The default follows your system. Use the preview menu to try light and dark. To keep dark mode, replace the opening HTML tag with this one. Change <code>dark</code> to <code>light</code> or remove the attribute to follow the system again.',code:'<html lang="en" data-slop-theme="dark">'},
    {title:'Using the original SlopUI',text:`In <a href="${original}">the first SlopUI build</a>, this stylesheet was called <code>slop.css</code>. The same rules now live in <code>slop-dropin.css</code>. If you update an old page, download that file and point its original link to the new filename. Keep just one Slop stylesheet on the page.`,
      html:`<p>Today, <code>slop.css</code> is the component library. For a site with Bootstrap classes, follow the <a href="${doc('getting-started/bootstrap')}">Bootstrap swap guide</a>.</p>`},
    {title:'Check an existing site',text:`Look at tables, forms and navigation on a narrow screen. The theme changes spacing and type sizes. More specific selectors and inline styles can still win. Styles inside iframes and shadow roots need their own stylesheet. Remove the link and any overrides to undo the change.`,
      html:`<a class="icon-link" href="${doc('getting-started/drop-in')}">Explore the full SlopCon example →</a>`}
  ]
}
