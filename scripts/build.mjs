import { dropInPath } from '../docs-src/drop-in.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import './css.mjs'
import './check-css.mjs'
import { inventory, labels, reference, pathFor } from '../docs-src/layout.mjs'
import { home, directory, exampleIndex, examplePage, notes, icons } from '../docs-src/pages.mjs'
import guides from '../docs-src/guides.mjs'
import other from '../docs-src/other.mjs'
import utilities from '../docs-src/utilities.mjs'
import components from '../docs-src/static.mjs'
import interactive from '../docs-src/interactive.mjs'
import examples from '../docs-src/examples.mjs'

const all = [...guides, ...other, ...utilities, ...components, ...interactive]
const order = Object.keys(inventory.pages)
order.splice(1,0,'getting-started/bootstrap')
order.splice(order.indexOf('getting-started/contribute')+1,0,'getting-started/drop-in',dropInPath)
assert.deepEqual(all.map(pathFor).sort(), [...order].sort())
assert.deepEqual(examples.map(p=>'examples/'+p.slug).sort(), Object.keys(inventory.examples).sort())
const pages = order.map(path=>all.find(p=>pathFor(p)===path))
const search = []
const outputs = new Set()
function write(file, content) {
  const path = fileURLToPath(new URL('../'+file,import.meta.url))
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,content)
}
function html(path, content) {
  assert(!outputs.has(path),'Duplicate output '+path)
  outputs.add(path)
  const prefix = path ? '../'.repeat(path.split('/').length) : ''
  write((path?path+'/':'')+'index.html',content.replaceAll('%ROOT%',prefix).replace(/[ \t]+$/gm,''))
}

html('',home())
html('docs',directory(pages))
for (const group of Object.keys(labels)) {
  if (group !== 'migration') html('docs/'+group,directory(pages,group))
}
for (const p of pages) {
  const path = 'docs/'+pathFor(p)
  assert(p.sections.length && p.intro && p.title,'Incomplete page '+path)
  html(path,reference(p,pages))
  const tags = new Set([...p.sections.map(s=>s.title), ...(p.keywords || [])])
  for (const s of p.sections) {
    for (const m of (s.demo || '').matchAll(/class="([^"]+)"/g))
      for (const token of m[1].split(/\s+/)) tags.add(token)
  }
  search.push([p.title,labels[p.group],path,[...tags].join(' ')])
}
html('examples',exampleIndex(examples))
for (const page of examples) {
  const path = 'examples/'+page.slug
  html(path,examplePage(page))
  search.push([page.title,'Examples',path,page.group+' '+page.intro])
}
html('icons',icons())
html('blog',notes())
html('versions',notes(true))
search.push(['Icons','Library','icons','SVG sprite'],['Components','Library','docs/components','Gallery'],['Examples','Library','examples','Templates'])
write('demo/search.js','window.slopPages = '+JSON.stringify(search,null,2)+'\n')
console.log('Wrote',outputs.size,'pages, including',pages.length,'guides and',examples.length,'examples')
