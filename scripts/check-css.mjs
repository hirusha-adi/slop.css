import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = name => readFileSync(new URL('../' + name,import.meta.url),'utf8')
const source = read('slop.css').replace(/\/\*[\s\S]*?\*\//g,'')
const selectors = Array.from(source.matchAll(/([^{}]+)\{/g), match => match[1].trim())
  .filter(selector => !selector.startsWith('@')).join('\n')
const classes = new Set(Array.from(selectors.matchAll(/\.([a-z][a-z0-9-]*)/g), match => match[1]))
const elements = new Set(Array.from(selectors.matchAll(/(?:^|[\s>~,+\(])([a-z][a-z0-9-]*)\b/gm), match => match[1]))
// A component may consume an optional property through a var() fallback.
const properties = new Set(source.match(/--bs-[a-zA-Z0-9-]+/g))
for (const [kind, actual] of Object.entries({classes, elements, properties})) {
  const expected = read('reference/' + kind + '.txt').trim().split('\n')
  assert.deepEqual(expected.filter(name => !actual.has(name)), [], 'Missing ' + kind + ' from the reference')
  console.log('Matched all', expected.length, 'Bootstrap 5.3.9',kind)
}
assert.doesNotMatch(source, /@import\b|url\(\s*['"]?https?:/i, 'CSS must be standalone')
