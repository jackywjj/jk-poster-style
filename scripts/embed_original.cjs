// 把本地照片整幅等比缩入海报。与 render.cjs 共用 Playwright 和 Chrome。
const { readFile, writeFile } = require('node:fs/promises')
const { parseArgs } = require('node:util')

const usage = [
  'node scripts/embed_original.cjs <海报> <原照> -o <新文件.png>',
  '  --width 16       照片占画布宽度的百分比',
  '  --corner auto    先试右上再试左上。指定 tr、tl、br、bl 时只试该角',
  '  --margin 48      边距像素，默认短边的 5%',
  '  --avoid x,y,w,h  保护区像素，原点在左上，可重复',
  '  --label ORIGINAL --color "#28342e"  单行题注与框线颜色'
].join('\n')

async function localImage(file) {
  const bytes = await readFile(file)
  const head = bytes.subarray(0, 8).toString('hex')
  const type = head === '89504e470d0a1a0a' ? 'png' : head.startsWith('ffd8ff') ? 'jpeg' : null
  if (!type) throw new Error('请提供本地 PNG 或 JPEG 图片')
  return 'data:image/' + type + ';base64,' + bytes.toString('base64')
}

async function compose({ sheet, source, width, margin, avoid, corner, label, color }) {
  async function decode(url) {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
  }
  const [poster, photo] = await Promise.all([decode(sheet), decode(source)])
  const canvas = document.createElement('canvas')
  const W = canvas.width = poster.naturalWidth
  const H = canvas.height = poster.naturalHeight
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(poster, 0, 0)
  const m = margin ?? Math.round(Math.min(W, H) * 0.05)
  const w = Math.round(W * width / 100)
  const h = Math.round(w * photo.naturalHeight / photo.naturalWidth)
  const line = Math.max(1, Math.round(W / 1100))
  const font = Math.max(12, Math.round(w * 0.095))
  const bw = w + 2 * line
  const bh = h + 2 * line + Math.ceil(font * 1.85)
  if (!w || !h || bw + 2 * m > W || bh + 2 * m > H) throw new Error('照片和题注放不下，请调整边距或宽度')
  for (const [x, y, a, b] of avoid) {
    if (x + a > W || y + b > H) throw new Error('保护区超出画布，请按成稿尺寸标注')
  }
  ctx.font = 'bold ' + font + 'px "Courier New", "PingFang SC", monospace'
  ctx.letterSpacing = (font * 0.09) + 'px'
  if (ctx.measureText(label).width > bw) throw new Error('题注太长，请缩短或加宽小窗')
  // 只筛掉明显的笔画、杂色和低反差区域。靠 --avoid 标出语义上不能覆盖的区域。
  function clear(x, y) {
    if (avoid.some(([a, b, u, v]) => x < a + u && a < x + bw && y < b + v && b < y + bh)) return false
    const pixels = ctx.getImageData(x, y, bw, bh).data
    const ink = color.slice(1).match(/../g).map(c => parseInt(c, 16))
    const light = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b
    const paper = light(pixels[0], pixels[1], pixels[2])
    if (Math.abs(paper - light(...ink)) < 90) return false
    let busy = 0
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 255 || Math.abs(light(pixels[i], pixels[i+1], pixels[i+2]) - paper) > 32) busy++
    }
    return busy <= bw * bh * 0.001
  }
  const corners = corner === 'auto' ? ['tr', 'tl'] : [corner]
  for (const candidate of corners) {
    const x = candidate.endsWith('r') ? W - m - bw : m
    const y = candidate.startsWith('b') ? H - m - bh : m
    if (!clear(x, y)) continue
    ctx.fillStyle = ctx.strokeStyle = color
    ctx.lineWidth = line
    ctx.strokeRect(x + line / 2, y + line / 2, bw - line, h + line)
    ctx.textBaseline = 'middle'
    ctx.fillText(label, x, y + h + 2 * line + font * 1.17)
    // 在独立画布原点完成缩放，移动位置时保持同一份采样结果。Chrome 解码时应用 EXIF 方向。
    const inset = document.createElement('canvas')
    inset.width = w
    inset.height = h
    const sample = inset.getContext('2d', { willReadFrequently: true })
    sample.imageSmoothingQuality = 'high'
    sample.drawImage(photo, 0, 0, w, h)
    ctx.drawImage(inset, x + line, y + line)
    return {
      png: canvas.toDataURL('image/png'),
      corner: candidate, label, photo: [x + line, y + line, w, h], bounds: [x, y, bw, bh]
    }
  }
  throw new Error('小窗可能压住内容、进入保护区或题注反差不足。请在底稿留位，调整位置或颜色后重试')
}

async function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    output: { type: 'string', short: 'o' }, width: { type: 'string', default: '16' },
    corner: { type: 'string', default: 'auto' }, margin: { type: 'string' },
    avoid: { type: 'string', multiple: true, default: [] },
    label: { type: 'string', default: 'ORIGINAL' }, color: { type: 'string', default: '#28342e' },
    help: { type: 'boolean', short: 'h' }
  } })
  if (values.help) return console.log(usage)
  if (positionals.length !== 2 || !/\.png$/i.test(values.output || '')) throw new Error(usage)
  const width = Number(values.width)
  if (!(width > 0 && width < 100)) throw new Error('宽度须为 0 到 100 之间的百分数')
  if (values.margin !== undefined && !/^\d+$/.test(values.margin)) throw new Error('边距须为非负整数')
  if (!['auto', 'tr', 'tl', 'br', 'bl'].includes(values.corner)) throw new Error(usage)
  if (!/^#[a-f\d]{6}$/i.test(values.color) || !values.label.trim() || /[\r\n]/.test(values.label)) throw new Error(usage)
  const avoid = values.avoid.map(rect => {
    if (!/^\d+,\d+,[1-9]\d*,[1-9]\d*$/.test(rect)) throw new Error('保护区格式为 x,y,w,h，宽高须为正整数')
    return rect.split(',').map(Number)
  })
  const [sheet, source] = await Promise.all(positionals.map(localImage))
  const { chromium } = require('playwright')
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage()
    await page.context().setOffline(true)
    const { png, ...report } = await page.evaluate(compose, {
      sheet, source, ...values, width, margin: values.margin === undefined ? null : Number(values.margin), avoid
    })
    if (!png.startsWith('data:image/png;base64,')) throw new Error('PNG 编码失败，请检查图像尺寸')
    await writeFile(values.output, Buffer.from(png.split(',')[1], 'base64'), { flag: 'wx' })
    console.log(JSON.stringify({ output: values.output, ...report }))
  } finally {
    await browser.close()
  }
}
main().catch(error => {
  console.error(error.code === 'EEXIST' ? '输出文件已存在，请另存新文件' : error.message)
  process.exitCode = 1
})
