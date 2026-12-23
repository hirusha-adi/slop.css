import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { resolve } from 'node:path'
import { readdirSync } from 'node:fs'

let browser
before(async () => {
  browser = await chromium.launch({ executablePath:process.env.CHROME || undefined })
})
after(async () => browser?.close())

const origin = 'https://slop.test/'
async function openPage(width, dark=false) {
  const page = await browser.newPage({
    viewport:{width,height:860}, colorScheme:dark?'dark':'light',
    reducedMotion:width<600?'reduce':'no-preference',
    permissions:['clipboard-read','clipboard-write']
  })
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(4000)
  // Simulate a secure static origin. Never load remote scripts or assets.
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (!url.href.startsWith(origin)) {
      errors.push('Unexpected network request '+url.href)
      return route.abort()
    }
    return route.fulfill({path:resolve(url.pathname.slice(1) || 'index.html')})
  })
  return {page, errors}
}

for (const width of [375,1280]) {
  test('Documentation controls at '+width, async t=>{
    const {page,errors}=await openPage(width,width===375)
    t.after(()=>page.close())
    await page.goto(origin)
    const theme=page.locator('#theme')
    const previous=await theme.getAttribute('aria-pressed')
    await theme.click()
    assert.notEqual(await theme.getAttribute('aria-pressed'),previous)
    await page.fill('#prompt','A human request')
    await page.click('[data-bs-target="#magic"]')
    assert.match(await page.textContent('#magic [data-pitch]'),/A human request/)
    await page.keyboard.press('Escape')
    await page.click('#human-tab')
    assert(await page.isVisible('#human-pane'))
    await page.keyboard.press('Control+k')
    await page.fill('#query','buttons')
    await page.keyboard.press('Enter')
    await page.waitForURL('**/components/buttons/index.html')
    if (width<992) await page.click('[data-bs-target="#mobile-nav"]')
    const rail = width<992?'#mobile-nav':'#chapters'
    await page.click(rail+' [href$="getting-started/bootstrap/index.html"]')
    await page.waitForURL('**/getting-started/bootstrap/index.html')
    await page.locator('[data-copy]').first().click()
    await page.waitForFunction(()=>document.querySelector('[data-copy]').textContent.includes('Copied!'))
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://cdn.jsdelivr.net/gh/hirusha-adi/slop.css@main/slop.css')
    await page.goto(origin+'docs/getting-started/drop-in/index.html')
    for (const disabled of [true,false]) {
      await page.click('#dropin-switch')
      assert.equal(await page.evaluate(()=>document.querySelector('iframe').contentDocument.querySelector('link').disabled),disabled)
    }
    assert.deepEqual(errors,[])
  })
}

const controllers = ['slop.js']
if (process.env.BOOTSTRAP_JS) controllers.push(process.env.BOOTSTRAP_JS)
for (const controller of controllers) {
  test('Same Bootstrap markup with '+controller,async t=>{
    const {page,errors}=await openPage(360)
    t.after(()=>page.close())
    await page.setContent(`<!doctype html><link rel="stylesheet" href="${origin}slop.css">
      <nav class="navbar navbar-expand-lg">
        <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">Menu</button>
        <div class="collapse navbar-collapse" id="menu">Navigation</div>
      </nav>
      <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#info">Open</button>
      <div class="modal fade" id="info" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered"><div class="modal-content">
          <div class="modal-body">Hello</div>
          <button class="btn" data-bs-dismiss="modal">Close</button>
        </div></div>
      </div>
      <button class="btn" data-bs-toggle="offcanvas" data-bs-target="#drawer">More</button>
      <div class="offcanvas offcanvas-end" id="drawer" tabindex="-1">
        <button class="btn" data-bs-dismiss="offcanvas">Done</button>
      </div>
      <div class="dropdown">
        <button class="btn dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="inside" aria-expanded="false">Options</button>
        <div class="dropdown-menu"><button class="dropdown-item">One</button><button class="dropdown-item">Two</button></div>
      </div>
      <div role="tablist" class="nav nav-tabs">
        <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#one" role="tab">A</button>
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#two" role="tab">B</button>
      </div>
      <div class="tab-content"><div id="one" class="tab-pane active">One</div><div id="two" class="tab-pane">Two</div></div>
      <div class="alert alert-warning alert-dismissible">Alert <button class="btn-close" data-bs-dismiss="alert"></button></div>`)
    await page.addScriptTag({path:controller})
    assert.equal(await page.isVisible('#menu'),false)
    await page.click('.navbar-toggler')
    await page.waitForSelector('#menu.show')
    for (const type of ['modal','offcanvas']) {
      assert.equal(await page.isVisible('.'+type),false)
      await page.click('[data-bs-toggle="'+type+'"]')
      await page.waitForSelector('.'+type+'.show')
      await page.click('[data-bs-dismiss="'+type+'"]')
      await page.waitForSelector('.'+type,{state:'hidden'})
      await page.waitForSelector('.'+type+'-backdrop',{state:'hidden'})
    }
    await page.click('.dropdown-toggle')
    await page.keyboard.press('ArrowDown')
    assert.equal(await page.evaluate(()=>document.activeElement.textContent),'One')
    await page.keyboard.press('Escape')
    await page.waitForSelector('.dropdown-menu',{state:'hidden'})
    await page.click('.dropdown-toggle')
    await page.click('.navbar-toggler')
    assert(await page.isVisible('.dropdown-menu'))
    await page.click('.dropdown-item:first-child')
    await page.waitForSelector('.dropdown-menu',{state:'hidden'})
    await page.click('[data-bs-target="#one"]')
    await page.keyboard.press('ArrowRight')
    await page.waitForSelector('#two')
    assert.equal(await page.isVisible('#one'),false)
    await page.click('[data-bs-dismiss="alert"]')
    await page.waitForSelector('.alert',{state:'hidden'})
    assert.deepEqual(errors,[])
  })
}

test('All site pages load and fit a phone and a desktop',async t=>{
  const {page,errors}=await openPage(320)
  t.after(()=>page.close())
  const files = ['index.html','example.html','blog/index.html','versions/index.html','icons/index.html']
  for (const folder of ['docs','examples']) {
    for (const file of readdirSync(folder,{recursive:true})) {
      if (file.endsWith('.html')) files.push(folder+'/'+file.replaceAll('\\','/'))
    }
  }
  for (const file of files) {
    await page.goto(origin+file)
    await page.evaluate(()=>document.fonts.ready)
    for (const width of [320,1280]) {
      await page.setViewportSize({width,height:850})
      const scroll = await page.evaluate(()=>document.documentElement.scrollWidth)
      assert.equal(scroll,width,'Unexpected width on '+file)
    }
    assert.deepEqual(errors,[],file)
  }
})
