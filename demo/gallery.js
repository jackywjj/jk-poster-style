const byId = id => document.getElementById(id)
const grid = byId('grid')
const viewer = byId('viewer')
const sizes = document.querySelectorAll('.sizes button')
const link = byId('download')
const local = location.protocol === 'file:'
if (local) {
  link.removeAttribute('download')
  link.target = '_blank'
  link.rel = 'noopener'
  byId('action').textContent = '查看原图'
  link.querySelector('svg').innerHTML = '<use href="#open"/>'
}
const pad = value => String(value).padStart(2, '0')
const all = catalog.flatMap(style => style.works.map((work, order) => ({ style, work, order })))
  .sort((a, b) => a.order - b.order)
let visible = all
let current = 0

byId('total').textContent = pad(catalog.length) + ' 种风格　/　' + pad(all.length) + ' 张海报'
for (const style of [null, ...catalog]) {
  const button = document.createElement('button')
  button.textContent = style ? style.name : '全部作品'
  button.setAttribute('aria-pressed', !style)
  button.onclick = () => {
    for (const item of byId('filters').children) item.setAttribute('aria-pressed', item === button)
    visible = style ? all.filter(entry => entry.style === style) : all
    render()
  }
  byId('filters').append(button)
}

sizes.forEach((button, i) => {
  button.onclick = () => {
    sizes.forEach(item => item.setAttribute('aria-pressed', button === item))
    grid.classList.toggle('large', i === 1)
  }
})

function render() {
  grid.replaceChildren()
  visible.forEach(({ style, work }, index) => {
    const card = byId('card').content.firstElementChild.cloneNode(true)
    card.querySelector('img').src = 'posters/' + work.file + '.jpg'
    card.querySelector('strong').textContent = work.title
    card.querySelector('.meta').textContent = style.id + '　' + style.name
    card.onclick = () => show(index)
    grid.append(card)
  })
}

function show(index) {
  current = (index + visible.length) % visible.length
  const { style, work } = visible[current]
  const full = byId('full')
  byId('size').textContent = ''
  full.onload = () => { byId('size').textContent = full.naturalWidth + ' × ' + full.naturalHeight }
  full.src = link.href = 'posters/' + work.file + '.jpg'
  full.alt = style.name + ' · ' + work.title
  if (!local) link.download = work.file + '-' + work.title + '.jpg'
  byId('position').textContent = pad(current + 1) + ' / ' + pad(visible.length)
  byId('number').textContent = style.id + '　' + style.name
  byId('title').textContent = work.title
  byId('idea').textContent = style.idea
  byId('method').textContent = work.layout
  byId('note').textContent = work.note
  byId('uses').textContent = style.uses
  if (!viewer.open) viewer.showModal()
  viewer.scrollTop = 0
}

byId('prev').onclick = () => show(current - 1)
byId('next').onclick = () => show(current + 1)
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') show(current - 1)
  if (event.key === 'ArrowRight') show(current + 1)
}
byId('help').onclick = () => byId('manual').showModal()
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  }
}
render()
