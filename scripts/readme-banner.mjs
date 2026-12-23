// Run with CHROME=/path/to/chromium node scripts/readme-banner.mjs after npm ci.
import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined })
try {
  const page = await browser.newPage({
    viewport: { width: 900, height: 222 }, reducedMotion: 'reduce'
  })
  await page.goto(new URL('../index.html', import.meta.url).href)
  await page.setContent(`<!doctype html>
    <link rel="stylesheet" href="slop.css">
    <style>
      @font-face { font-family: Jakarta; src: url("demo/plus-jakarta-sans.woff2"); font-weight: 200 800 }
      body { background: transparent }
      main {
        display: grid;
        place-content: center;
        position: relative;
        isolation: isolate;
        height: 100vh;
        overflow: hidden;
        border-radius: 24px;
        box-shadow: inset 0 0 0 1px var(--bs-border);
      }
      .sl-aurora {
        background-size: 17px 17px, 100% 700px, 100% 700px, 100% 700px, auto;
        background-position: center, 0 -175px, 0 -175px, 0 -195px, center;
      }
      .sl-brand { font-family: Jakarta; font-size: 86px; letter-spacing: -.04em; gap: .16em; margin-block-end: .12em }
      .sl-brand img { width: .93em; margin-top: .12em }
      .sl-gradient-text { letter-spacing: -.012em }
      .sl-hero-art img { top: 24%; left: 6%; width: 13%; animation: none }
      .sl-hero-art img + img { top: 16%; left: auto; right: 4%; width: 17% }
      .sl-hero-art i:nth-of-type(4) { top: 17%; right: 18% }
      .sl-hero-art i:nth-of-type(5) { top: 42%; right: 1.8% }
      .sl-hero-art i:nth-of-type(6) { top: 73%; right: 21% }
    </style>
    <main class="sl-aurora">
      <div class="sl-hero-art">
        <img src="demo/sparkle.webp" alt=""><img src="demo/robot.webp" alt="">
        <i></i><i></i><i></i><i></i><i></i><i></i>
      </div>
      <div class="sl-brand"><img src="demo/logo.svg" alt=""><span>slop<span class="sl-gradient-text">.css</span></span></div>
    </main>`)
  await page.evaluate(() => document.fonts.ready)
  // Render directly to WebP with transparent corners.
  const renderer = await page.context().newCDPSession(page)
  await renderer.send('Emulation.setDefaultBackgroundColorOverride', { color: { r:0, g:0, b:0, a:0 } })
  for (const mode of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: mode })
    const path = new URL(`../demo/banner-${mode}.webp`, import.meta.url)
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    const { data } = await renderer.send('Page.captureScreenshot', {
      format: 'webp', quality: 96, clip: { x: 0, y: 0, ...page.viewportSize(), scale: 2 }
    })
    await writeFile(path, Buffer.from(data, 'base64'))
  }
} finally {
  await browser.close()
}
