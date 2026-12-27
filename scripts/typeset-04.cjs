// 第四辑的排字源稿。输出离线 HTML，底图相对 HTML 所在目录读取。
// 在副本中编辑。用 node scripts/typeset-04.cjs > assets/edition-04.html 重新排版。
const W = 1086,
  H = 1448
const song = "'Songti SC','STSong',serif",
  black = "'Noto Sans CJK SC','PingFang SC',sans-serif",
  wen = "'LXGW WenKai','Kaiti SC',serif",
  xing = "'Xingkai SC','Kaiti SC',serif"
const gar = "'Baskerville','Times New Roman',serif",
  mono = "'Courier New',monospace",
  sans = "'Helvetica Neue',sans-serif"
const N = (v) => +v.toFixed(2)
// 可替换文案以普通文字输出，保留标点、书名号及特殊符号。
const escapeText = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const svg = (content) =>
  `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" >${content}</svg>`
const text = (x, y, str, sz, font, weight = 500, color = 'currentColor', anchor = 'start', ls = 0, opt = '') =>
  `<text x="${N(x)}" y="${N(y)}" font-family="${font}" font-size="${sz}" font-weight="${weight}" ` +
  `fill="${color}" text-anchor="${anchor}" letter-spacing="${ls}" ${opt}>${escapeText(str)}</text>\n`
const g = (children, opt = '') => '<g ' + opt + '>\n' + children + '</g>\n'
const rot = (x, y, a) => 'transform="rotate(' + a + ' ' + x + ' ' + y + ')"'
const circ = (x, y, r, c, opt = '') =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" ' + opt + '/>'
const rule = (d, c = 'currentColor', w = 1, opt = '') =>
  '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" ' + opt + '/>\n'
const cross = (x, y, k, col, w = 1.3) =>
  rule('M' + (x - k) + ' ' + y + 'h' + k * 2 + 'M' + x + ' ' + (y - k) + 'v' + k * 2, col, w)
const art = (key, title, colour, bg, children, source = false) => {
  const label = escapeText(title)
  const image = source ? `<img src="edition-04/${key}.png" alt="${label}">\n` : ''
  return `<article id="${key}" aria-label="${label}" style="color:${colour};background:${bg}">\n${image}${svg(children)}</article>\n`
}
const index = []

// 贝塞尔曲线只用于计算落字点，翼面由文字组成。
function bez(points, t) {
  if (points.length === 1) return points[0]
  return bez(
    points.slice(1).map(([x, y], i) => [(1 - t) * points[i][0] + t * x, (1 - t) * points[i][1] + t * y]),
    t
  )
}
function perimeter(start, ...arcs) {
  const p = [start]
  for (const a of arcs) {
    const q = [p.at(-1)]
    for (let j = 0; j < a.length; j += 2) q.push([a[j], a[j + 1]])
    for (let i = 1; i <= 20; i++) p.push(bez(q, i / 20))
  }
  return p
}
function inside(poly, x, y) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i],
      [c, d] = poly[j]
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit
  }
  return hit
}
const oval = (x, y, cx, cy, a, b, deg = 0) => {
  const t = (deg * Math.PI) / 180,
    s = Math.sin(t),
    c = Math.cos(t)
  return ((c * (x - cx) + s * (y - cy)) / a) ** 2 + ((-s * (x - cx) + c * (y - cy)) / b) ** 2 < 1
}
// PS-12 A  化蝶
function butterfly() {
  const navy = '#17233c',
    sky = '#166ad9',
    pale = '#62a8e5',
    warm = '#fe4e24',
    paper = '#fff8e9'
  const fore = perimeter(
    [5, -4],
    [49, -157, 295, -363, 464, -416],
    [506, -425, 507, -375, 483, -316],
    [462, -266, 460, -192, 433, -162],
    [423, -109, 396, -99],
    [380, -50, 351, -41],
    [351, -10, 310, -2],
    [295, 33, 254, 29],
    [204, 76, 35, 20, 5, -4]
  )
  const hind = perimeter(
    [14, -45],
    [190, -28, 378, -4, 388, 110],
    [435, 164, 386, 182],
    [409, 239, 342, 224],
    [362, 283, 313, 276],
    [305, 299, 323, 355, 357, 402],
    [382, 447, 348, 480, 316, 433],
    [287, 382, 289, 343, 256, 307],
    [239, 307, 216, 274],
    [173, 314, 147, 266],
    [94, 298, 68, 234],
    [19, 236, 17, 121, 14, -45]
  )
  // 逐个翼室，内外两层色带，翅脉由深色汉字连续排成。
  const foreCells = [
    perimeter(
      [36, -44],
      [97, -166, 211, -260, 352, -336],
      [353, -293, 301, -222],
      [257, -178, 101, -78, 36, -44]
    ),
    perimeter(
      [60, -39],
      [194, -119, 263, -168, 300, -192],
      [290, -152, 240, -111],
      [141, -70, 99, -58, 60, -39]
    ),
    perimeter([75, -27], [205, -74, 271, -116, 328, -120], [343, -97, 310, -68], [273, -46, 177, -26, 75, -27]),
    perimeter([53, -10], [141, -23, 235, -29, 290, -37], [287, -5, 250, 3], [184, 16, 120, 9, 53, -10]),
    perimeter(
      [246, -161],
      [337, -233, 353, -273],
      [402, -272, 387, -217],
      [377, -184, 344, -142],
      [311, -152, 277, -146, 246, -130]
    ),
    perimeter([297, -106], [365, -169, 381, -177], [411, -147, 366, -113], [322, -88, 297, -106])
  ]
  const hindCells = [
    perimeter([34, 10], [88, 47, 89, 135, 103, 195], [86, 221, 63, 191], [25, 120, 34, 10]),
    perimeter([56, 22], [154, 68, 165, 137, 182, 211], [139, 248, 116, 208], [116, 158, 92, 88, 56, 22]),
    perimeter([104, 42], [160, 70, 262, 135, 244, 199], [209, 234, 191, 197], [167, 110, 104, 42]),
    perimeter([144, 50], [218, 39, 331, 90, 323, 119], [300, 170, 262, 147], [199, 76, 144, 50]),
    perimeter([245, 37], [317, 11, 373, 77, 363, 91], [348, 114, 326, 83], [298, 53, 245, 37])
  ]
  const holes = [
    [449, -356, 13, 21, 33],
    [420, -308, 11, 22, 26],
    [411, -258, 9, 18, 28],
    [401, -201, 10, 14, 29],
    [358, -85, 9, 14, 43],
    [325, -47, 10, 13, 41],
    [272, -4, 9, 13, 20],
    [376, 145, 18, 10, 20],
    [342, 201, 17, 11, 11],
    [269, 249, 24, 13, 6],
    [198, 247, 14, 10, 19],
    [125, 238, 11, 9, 19],
    [59, 184, 12, 8, 35]
  ]
  const body = ['翩', '翩', '蝴', '蝶', '春', '风', '吹', '过', '一', '朵', '花', '学', '会', '了', '飞']
  const form = (x, y) => {
    if (inside(fore, x, y)) {
      if (holes.slice(0, 7).some((h) => oval(x, y, ...h))) return ''
      if (oval(x, y, 389, -316, 17, 38, 34)) return warm
      if (foreCells.some((c) => inside(c, x, y)))
        return x < 115 ? sky : x + y > 139 || x < -y * 1.26 ? pale : sky
      return navy
    }
    if (!inside(hind, x, y)) return ''
    if (holes.slice(7).some((h) => oval(x, y, ...h))) return ''
    if (oval(x, y, 292, 195, 42, 41, -3)) {
      if (oval(x, y, 300, 184, 9, 6)) return ''
      return oval(x, y, 290, 196, 23, 24) ? navy : warm
    }
    if (oval(x, y, 86, 216, 21, 16, 30) || oval(x, y, 365, 122, 17, 13, 17)) return warm
    if (oval(x, y, 327, 412, 8, 44, -27)) return pale
    if (hindCells.some((c) => inside(c, x, y))) return y > 122 ? pale : sky
    return navy
  }
  let chars = ''
  const step = 13,
    sy = 13,
    cy = 742
  for (let j = -34; j <= 36; j++) {
    const y = j * sy
    for (let i = 2; i <= 39; i++) {
      const x = i * step
      const c = form(x, y)
      if (!c) continue
      const k = (i + j * 4 + 6000) % body.length
      const glyph =
        c === navy
          ? ['蝶', '舞', '翩', '翩', '翼', '蝶', '影', '繁', '蝴', '蝶'][(k + 3 * i) % 10]
          : c === sky
            ? ['飞', '舞', '花', '开', '春', '风', '吹', '过'][k % 8]
            : c === warm
              ? '蝶'
              : body[k]
      for (const dir of [-1, 1]) {
        const w = c === navy ? 0.16 : c === warm ? 0.4 : c === sky ? 0.15 : 0
        chars += `<text x="${543 + dir * x}" y="${cy + y + 5}" fill="${c}" stroke="${c}" stroke-width="${w}">${escapeText(glyph)}</text>\n`
      }
    }
  }
  // 触须、胸和腹同样只排字。
  let b = ''
  for (const dir of [-1, 1]) {
    for (let j = 0; j < 20; j++) {
      const [x, y] = bez(
        [
          [11, -50],
          [19, -99],
          [62, -176],
          [106, -197]
        ],
        j / 19
      )
      b += text(543 + dir * x, cy + y, '飞', j > 17 ? 14 : 8, black, 900, navy, 'middle')
    }
  }
  const axis = Array.from('蝴蝶翩翩飞入花间')
  ;[23, 34, 33, 29, 25, 21, 17, 12].reduce((y, sz, i) => {
    b += text(
      543,
      cy + y + sz,
      axis[i],
      sz,
      black,
      700,
      navy,
      'middle',
      0,
      'stroke="' + navy + '" stroke-width=".4"'
    )
    return y + sz + 3
  }, -61)
  let type = ''
  type += text(543, 96, 'M E T A M O R P H O S I S', 20, gar, 600, navy, 'middle', 3)
  type += text(551, 241, '化蝶', 135, song, 900, navy, 'middle', 16)
  type += text(543, 1340, '风 从 花 里 走 过', 28, song, 600, navy, 'middle', 5)
  type += text(543, 1390, '一 朵 花 学 会 了 飞', 28, song, 600, navy, 'middle', 5)
  for (let x of [63, 1023]) for (let y of [87, 1377]) type += cross(x, y, 9, navy, 1.7)
  return art(
    'ps-12-a',
    '化蝶',
    navy,
    paper,
    g(chars, 'font-family="' + black + '" font-weight="900" text-anchor="middle" font-size="12.9"') + b + type
  )
}
index.push(butterfly())

// 同心字轨。每个字各自转向，圆心没有底色圆盘，也没有用图像裁字。
// PS-12 B  单曲循环
function vinyl() {
  const k = '#161922',
    center = '#e2391d',
    paper = '#f4f257'
  const cx = 489,
    cy = 693
  let strings = ''
  function track(r, sz, words, mode, start = 0) {
    const letters = Array.from(words)
    const n = Math.round((2 * Math.PI * r) / sz / letters.length) * letters.length
    let run = ''
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n + start,
        deg = (a * 180) / Math.PI
      const x = N(cx + r * Math.sin(a)),
        y = N(cy - r * Math.cos(a))
      const phase = Math.cos(2 * (a + 0.53 + Math.sin(r / 65) * 0.016))
      let strength = 1
      if (mode === 'track')
        strength =
          (1 - 0.65 * Math.pow(Math.max(phase, 0), 18) - 0.31 * Math.pow(Math.max(-phase, 0), 55)) *
          (1 - 0.06 * Math.cos(r / 12))
      const ch = letters[i % letters.length]
      const opacity = strength > 0.99 ? '' : ` opacity="${N(strength)}"`
      run += `<text transform="translate(${x} ${y}) rotate(${N(deg)})" y="${N(sz * 0.376)}"${opacity}>${escapeText(ch)}</text>`
    }
    const col = mode === 'sticker' ? center : k
    const width = mode === 'track' ? 0.48 : mode === 'break' ? 0.06 : 0.45
    return g(
      run,
      `font-family="${black}" font-size="${sz}" font-weight="900" stroke="${col}" stroke-width="${width}" fill="${col}" text-anchor="middle"`
    )
  }
  let ix = 0
  for (let r = 545; r >= 197; r -= 14) {
    const micro = ix === 1 || ix === 7 || ix === 15 || ix === 21 || ix === 25
    strings += track(
      r,
      micro ? 8.5 : 14.15,
      micro ? '再听一遍' : '单曲循环',
      micro ? 'break' : 'track',
      ix * 0.033
    )
    ix++
  }
  strings += track(184, 11, '听完再从头开始', 'break')
  for (let r = 163; r >= 125; r -= 13) strings += track(r, 13.3, '转圈', 'sticker', r * 0.043)
  let meta = ''
  meta += text(cx, cy - 32, 'A', 79, sans, 800, k, 'middle', -3)
  meta += circ(cx, cy, 12, k)
  meta += text(cx, cy + 61, '再听一遍', 27, black, 800, k, 'middle', 3)
  meta += text(cx, cy + 90, 'M O N O', 16, sans, 800, k, 'middle')
  let row = text(44, 89, 'ON REPEAT', 58, sans, 900, k, 'start', -2)
  row += text(1043, 89, '33 ⅓  RPM', 36, sans, 700, k, 'end', 0)
  row += rule('M46 113H1042', k, 3)
  row += text(39, 1400, '单曲循环', 143, black, 900, k, 'start', -7)
  row += text(1043, 1320, 'SIDE', 45, sans, 900, k, 'end', -1.6)
  row += text(1040, 1392, 'A', 92, sans, 900, k, 'end', -2)
  // 以圆轨和一个循环符号收尾。
  row += rule(
    'M740 1302h120q23 0 23 25v7m0 30H767q-25 0-25-23v-8m22-50-24 19 24 20m92 22 27 20-27 21',
    k,
    11,
    'stroke-linejoin="round"'
  )
  return art('ps-12-b', '单曲循环', k, paper, strings + meta + row)
}
index.push(vinyl())
function writeSheet() {
  process.stdout.write(
    `<!doctype html>
<html lang="zh-CN"><meta charset="utf-8">
<title>像素海报 · 第四辑 · PS-12 至 PS-15</title>
<style>
*{margin:0}body{background:#cbcac7}
article{position:relative;width:${W}px;height:${H}px;margin:0 auto 32px;isolation:isolate;overflow:hidden}
article>img,article>svg{display:block;position:absolute;inset:0;width:100%;height:100%}
#ps-13-a svg,#ps-13-b svg,#ps-15-b svg,#ps-15-a svg{mix-blend-mode:multiply}
</style>
` +
      index.join('\n') +
      '</html>\n'
  )
}

// 一个日记页由日期、某个瞬间和那天留的一句话组成。月份与时间均为虚构设计文案。
const dotted = (d, c, w = 3, sp = 8) => rule(d, c, w, 'stroke-dasharray=".2 ' + sp + '" stroke-linecap="square"')
function sun(x, y, c, r) {
  let rays = ''
  for (let i = 0; i < 12; i++) rays += rule('M' + (x + r + 5) + ' ' + y + 'h9', c, 2.3, rot(x, y, i * 30))
  return circ(x, y, r, 'none', 'stroke="' + c + '" stroke-width="2.3"') + rays
}
const italic = 'font-style="italic"'
// PS-13 A  剪短以后
function cut() {
  const blue = '#152b59',
    red = '#f65328'
  let face = ''
  face += text(50, 171, '04', 158, gar, 400, blue, 'start', -8, italic)
  face += text(236, 190, '17', 150, gar, 400, blue, 'start', -7, italic)
  face += rule('M242 50L192 212', red, 3)
  face += text(61, 242, 'A P R I L', 20, mono, 700, blue, 'start', 3)
  face += text(61, 285, '17:42', 26, mono, 600, blue, 'start', 1.3)
  face += sun(998, 90, red, 18)
  face += text(941, 99, '晴，有风', 26, wen, 500, blue, 'end', 3)
  face += text(637, 199, '剪短以后', 74, xing, 400, blue, 'start', 11, rot(637, 199, -4))
  face += rule('M643 221Q815 176 953 200Q977 211 904 214', red, 2.8, 'stroke-linecap="round"')
  face += dotted(
    'M-9 1158C102 1093 284 1098 322 1190C359 1275 146 1307 154 1204C163 1102 466 1182 613 1241C715 1281 875 1267 927 1176',
    red,
    4,
    10
  )
  face += cross(927, 1176, 13, red, 3)
  face += text(
    535,
    1370,
    '走到巷口，风第一次吹到了耳朵。',
    46,
    wen,
    500,
    blue,
    'middle',
    4,
    rot(535, 1370, -1.8)
  )
  return art('ps-13-a', '剪短以后', blue, '#e6eff7', face, true)
}
// PS-13 B  第一炉
function roll() {
  const base = '#83321b',
    plum = '#524492'
  let p = ''
  p += text(65, 91, '11', 46, gar, 400, plum, 'start', 0, italic)
  p += text(132, 121, '09', 60, gar, 400, plum, 'start', 0, italic)
  p += rule('M136 46l-22 89', plum, 2)
  p += text(216, 113, 'NOVEMBER', 20, mono, 600, plum, 'start', 2)
  p += text(64, 296, '第一炉', 145, xing, 400, base, 'start', -2, rot(64, 296, -6))
  p += rule('M69 325Q229 286 338 294M267 304l112-19', plum, 3)
  // 记录出炉时刻。表针指向六时二十分。
  p += circ(864, 137, 63, 'none', 'stroke="' + plum + '" stroke-width="2.5"')
  for (let i = 0; i < 12; i++) p += rule('M864 81v' + (i % 3 === 0 ? 11 : 6), plum, 2, rot(864, 137, i * 30))
  p += rule('M858 167L864 137L902 159', plum, 3.1, 'stroke-linecap="round"')
  p += circ(864, 137, 4, plum)
  p += text(952, 171, '出', 25, wen, 500, base)
  p += text(952, 207, '炉', 25, wen, 500, base)
  p += dotted(
    'M931 977C954 1008 962 1144 876 1176S749 1172 801 1127S906 1201 801 1234Q751 1251 667 1241',
    plum,
    4.3,
    10
  )
  p += text(70, 1293, '06:20', 116, gar, 400, plum, 'start', -1.3, italic)
  p += text(997, 1371, '掰下一个角，窗外正好天亮。', 47, wen, 500, base, 'end', 3, rot(997, 1371, 1.5))
  p += rule('M58 1330Q103 1338 196 1331', plum, 1.7)
  return art('ps-13-b', '第一炉', base, '#ffeab7', p, true)
}
index.push(cut())
index.push(roll())
// 纸白标题也用网点留孔，文字图层和插画分开。
const screen = (id, sz, r, col) => {
  const tile = `M0 0h${sz + 0.3}v${sz + 0.3}H0Z`
  const hole = `M${sz / 2 - r} ${sz / 2}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 -${r * 2} 0Z`
  return (
    `<defs><pattern id="${id}" width="${sz}" height="${sz}" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">` +
    `<path fill-rule="evenodd" fill="${col}" d="${tile} ${hole}"/></pattern></defs>\n`
  )
}

// PS-14 A  浮游
function drift() {
  const paper = '#fff9e9',
    ink = 'url(#whiteDots)'
  let p = screen('whiteDots', 4.9, 0.69, paper)
  p += text(57, 269, '浮', 209, song, 600, ink, 'start', 0, 'stroke="' + ink + '" stroke-width="1"')
  p += text(75, 479, '游', 201, song, 600, ink, 'start', 0, 'stroke="' + ink + '" stroke-width="1"')
  p += text(1010, 1358, 'Adrift', 106, gar, 400, paper, 'end', 0, italic)
  return art('ps-14-a', '浮游', paper, '#3958bb', p, true)
}
// PS-14 B  去野
function gallop() {
  const paper = '#fff9e9',
    ink = 'url(#roseDots)'
  let p = screen('roseDots', 5.1, 0.86, paper)
  p += g(
    text(
      299,
      384,
      '去野',
      308,
      xing,
      400,
      ink,
      'start',
      26,
      'stroke="' + ink + '" stroke-width="5.3" stroke-linejoin="round"'
    ),
    'transform="translate(509 214) rotate(-6) skewX(-12) translate(-568 -254)"'
  )
  p += text(546, 468, 'U N T E T H E R E D', 26, gar, 600, paper, 'middle', 5)
  return art('ps-14-b', '去野', paper, '#be7780', p, true)
}
index.push(drift())
index.push(gallop())
// 极小图签保留口语的节奏，撤去大标题、编号和分栏。
// PS-15  半个秋天、夏天开到三档
function quiet() {
  const red = '#b32421',
    blue = '#183cbc'
  let r = text(54, 1398, '半个秋天', 41, song, 900, red, 'start', 8)
  r += circ(57, 1312, 5, red) + circ(74, 1308, 4, red) + circ(65, 1297, 3, red)
  let b = [...'夏天开到三档'].map((ch, i) => text(997, 890 + i * 44, ch, 35, song, 900, blue, 'middle')).join('')
  b += rule('M982 1128h30M986 1137h22M990 1146h14', blue, 2.5)
  return [
    art('ps-15-a', '半个秋天', red, '#fcf0dd', r, true),
    art('ps-15-b', '夏天开到三档', blue, '#fffefa', b, true)
  ]
}
index.push(...quiet())
writeSheet()
