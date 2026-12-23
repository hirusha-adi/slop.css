import { dropInPath } from '../docs-src/drop-in.mjs'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import './check-css.mjs'
import { inventory, labels, site, cdn } from '../docs-src/layout.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const routes = [
  '', 'docs/', 'examples/', 'versions/', 'blog/', 'icons/',
  'docs/getting-started/bootstrap/', 'docs/getting-started/drop-in/', 'docs/'+dropInPath+'/',
  ...Object.keys(labels).map(label=>'docs/'+label+'/'),
  ...Object.keys(inventory.pages).map(path=>'docs/'+path+'/'),
  ...Object.keys(inventory.examples).map(path=>path+'/')
]
const pages = new Set(routes.map(path=>path+'index.html'))
const fragments = new Map()
const anchors = []
for (const path of pages) {
  const file = resolve(root,path)
  const source = readFileSync(file,'utf8')
  assert.match(source, /<link rel="stylesheet" href="(?:\.\.\/)*slop\.css">/, path)
  assert.match(source, /<script src="(?:\.\.\/)*slop\.js" defer>/, path)
  assert.doesNotMatch(source, /%ROOT%|<link[^>]+bootstrap(?:\.min)?\.css/, path)
  // Links in copyable markup need to work outside the documentation site.
  for (const [url] of source.matchAll(/https:\/\/[^"\s<>]+/g)) {
    const base = [site, cdn].find(prefix=>url.startsWith(prefix))
    if (!base) continue
    const asset = url.slice(base.length).split(/[?#]/)[0]
    assert(existsSync(resolve(root,asset)),path+' references missing '+url)
    if (asset.endsWith('.html')) assert.equal(base,site,'Raw HTML link in '+path)
  }
  if (path === 'docs/getting-started/webpack/index.html') {
    assert(source.includes(String.raw`test: /\.css$/i`), 'Incorrect CSS loader rule')
  }
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size,'Repeated ID in '+path)
  fragments.set(path,new Set(ids))
  for (const [,attr,url] of source.matchAll(/\s(href|src|data-bs-target)="([^"]+)"/g)) {
    if (/^[a-z]+:/i.test(url)) continue
    if (attr==='data-bs-target' && url.startsWith('.')) {
      assert([...source.matchAll(/\sclass="([^"]+)"/g)].some(m=>m[1].split(/\s+/).includes(url.slice(1))),path+' missing '+url)
      continue
    }
    const [target,fragment] = url.split('#')
    const to = target ? resolve(dirname(file),target) : file
    assert(existsSync(to),path+' points to missing '+url)
    if (fragment) anchors.push({from:path,to:relative(root,to),fragment})
  }
}
for (const {from,to,fragment} of anchors) {
  if (fragments.has(to)) assert(fragments.get(to).has(fragment),from+' → '+to+'#'+fragment)
}
console.log('Checked',pages.size,'pages, including all local files and',anchors.length,'anchor targets')
