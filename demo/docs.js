// Site controls only. Components and previews run on slop.js.
const $ = (selector, scope = document) => scope.querySelector(selector)
const root = document.documentElement
const theme = $('#theme')
const prefersDark = matchMedia('(prefers-color-scheme: dark)')
function syncTheme() {
  const dark = root.dataset.bsTheme ? root.dataset.bsTheme === 'dark' : prefersDark.matches
  theme.setAttribute('aria-pressed', dark)
  theme.firstElementChild.style.display = dark ? 'none' : ''
  theme.lastElementChild.style.display = dark ? '' : 'none'
}
theme.onclick = () => {
  root.dataset.bsTheme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark'
  try { localStorage.setItem('slop-theme',root.dataset.bsTheme) } catch {}
  syncTheme()
}
prefersDark.addEventListener('change',syncTheme)
syncTheme()

const chapters = $('#chapters')
if (chapters) {
  const copy = chapters.cloneNode(true)
  copy.removeAttribute('id')
  copy.classList.remove('d-none','d-lg-block')
  $('[data-menu-rail]').append(copy)
  const current = $('[aria-current]',chapters)
  chapters.scrollTop = current.offsetTop - chapters.clientHeight / 3
  $('#mobile-nav').addEventListener('sl:shown',() => {
    $('.offcanvas-body').scrollTop = $('[aria-current]',copy).offsetTop - 160
  })
  const outline = [...document.querySelectorAll('#outline a')]
  const sections = outline.map(a=>document.getElementById(a.hash.slice(1)))
  const highlight = () => {
    const index = sections.findLastIndex(s=>s.getBoundingClientRect().top <= 140)
    outline.forEach((a,i) => {
      if (i === index) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
  }
  addEventListener('scroll',highlight,{passive:true})
  highlight()
}

const search = $('#search-dialog')
const query = $('#query')
const results = $('#results')
function renderSearch() {
  const term = query.value.toLowerCase().trim().replace(/^\./,'')
  const matches = window.slopPages.map(([title,group,path,tags]) => {
    const name = title.toLowerCase()
    const keywords = (group + ' ' + tags).toLowerCase()
    const score = !term ? 1 : name === term ? 5 : name.startsWith(term) ? 4 :
      name.includes(term) ? 3 : keywords.includes(term) ? 2 :
      term.split(/\s+/).every(word=>(name + ' ' + keywords).includes(word)) ? 1 : 0
    return {title,group,path,score}
  }).filter(p=>p.score).sort((a,b)=>b.score-a.score).slice(0,12)
  results.replaceChildren()
  for (const page of matches) {
    const a = document.createElement('a')
    a.href = root.dataset.root + page.path + '/index.html'
    a.className = 'nav-link justify-content-between text-start'
    a.textContent = page.title
    const small = document.createElement('small')
    small.className = 'text-body-secondary'
    small.textContent = page.group
    a.append(small)
    results.append(a)
  }
  if (!matches.length) results.textContent = 'No matching pages. Try a component or class name.'
}
search.addEventListener('sl:shown', () => { query.focus(); query.select(); renderSearch() })
query.oninput = renderSearch
document.addEventListener('keydown',e=>{
  const tag = e.target.tagName
  if (search.open) {
    const items = [query, ...results.children]
    const i = items.indexOf(e.target)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      items[(i + (e.key==='ArrowDown'?1:-1) + items.length) % items.length].focus()
    } else if (e.key === 'Enter' && e.target === query) results.firstElementChild?.click()
    return
  }
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') ||
    (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(tag) && !e.target.isContentEditable)) {
    if ($('dialog[open]')) return
    e.preventDefault()
    Slop.show(search)
  }
})

async function copyContent(button, text) {
  const label = $('span',button)
  const normal = label.textContent
  try {
    await navigator.clipboard.writeText(text)
    label.textContent = 'Copied!'
  } catch {
    // Show selectable source when clipboard access is blocked.
    window.prompt('Copy this text',text)
  }
  setTimeout(()=>label.textContent=normal,1700)
}
for (const button of document.querySelectorAll('[data-copy]')) {
  button.onclick = () => copyContent(button,button.dataset.copy || button.closest('.sl-preview').querySelector('code').textContent)
}
const filter = $('#icon-filter')
if (filter) {
  const buttons = document.querySelectorAll('[data-icon]')
  for (const button of buttons) button.onclick = () => copyContent(button,$('svg',button).outerHTML)
  filter.oninput = () => {
    let visible = 0
    for (const button of buttons) {
      button.hidden = !button.dataset.icon.includes(filter.value.toLowerCase().trim())
      if (!button.hidden) visible++
    }
    $('#icon-count').textContent = visible + (visible===1?' icon':' icons')
  }
}
const switcher = $('#dropin-switch')
if (switcher) {
  const iframe = $('#dropin-example')
  const scheme = $('#dropin-theme')
  const custom = $('#dropin-custom')
  const update = () => {
    const doc = iframe.contentDocument
    const sheet = doc?.querySelector('link[rel=stylesheet]')
    if (!sheet) return
    sheet.disabled = !switcher.checked
    if (scheme && custom) {
      scheme.disabled = custom.disabled = !switcher.checked
      const html = doc.documentElement
      if (scheme.disabled || scheme.value === 'auto') delete html.dataset.slopTheme
      else html.dataset.slopTheme = scheme.value
      doc.querySelector('style').media = custom.checked && switcher.checked ? 'all' : 'not all'
    }
  }
  iframe.addEventListener('load',update)
  for (const control of [switcher, scheme, custom]) control?.addEventListener('change',update)
  update()
}

const sampler = $('#sampler')
if (sampler) {
  const sync = () => {
    const value = sampler.value + '%'
    $('#saturation').style.width = value
    $('#saturation').parentElement.setAttribute('aria-valuenow',sampler.value)
    $('#percent').textContent = value
  }
  sampler.oninput = sync
  sync()
}

$('#magic')?.addEventListener('sl:show',()=>{
  const phrases = [
    'Updated.',
    'Your workflow just got a little smarter.',
    'Supercharge your workflow with AI-powered magic.',
    'In today’s rapidly evolving digital landscape, let’s delve into a new era of seamless, hyper-personalized experiences. ✨'
  ]
  const prompt = $('#prompt').value.trim()
  $('[data-pitch]').textContent = (prompt ? '“' + prompt + '” — ' : '') + phrases[Math.floor(sampler.valueAsNumber / 26)]
  $('[data-credit]').textContent = $('#model').value + ' · ' + sampler.value + '% slop'
})
