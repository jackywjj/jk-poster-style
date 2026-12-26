// Export each fixed-size <article id="..."> in a local poster sheet to a JPEG.
const { chromium } = require('playwright')
const { mkdir } = require('node:fs/promises')
const { resolve } = require('node:path')
const { pathToFileURL } = require('node:url')

async function render(sheet, directory) {
  if (!sheet || !directory) throw new Error('用法: node scripts/render.cjs <海报.html> <输出目录>')
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, javaScriptEnabled: false })
    await page.route(/^https?:/, route => route.abort())
    await page.goto(pathToFileURL(resolve(sheet)).href)
    await page.evaluate(async () => {
      await Promise.all([...document.images].map(img => img.decode()))
      await document.fonts.ready
    })
    const posters = await page.locator('article').all()
    const names = await Promise.all(posters.map(p => p.getAttribute('id')))
    if (!names.length || new Set(names).size !== names.length || !names.every(n => n && /^[a-z0-9-]+$/.test(n))) {
      throw new Error('每张海报须有唯一的英文小写或数字、短横线组成的 article id')
    }
    await mkdir(directory, { recursive: true })
    for (const [i, poster] of posters.entries()) {
      const path = resolve(directory, names[i] + '.jpg')
      await poster.screenshot({ path, quality: 96 })
      console.log(path)
    }
  } finally {
    await browser.close()
  }
}
render(...process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1 })
