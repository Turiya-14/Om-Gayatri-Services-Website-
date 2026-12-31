const panel = document.querySelector<HTMLElement>('#checklist')!
const send = document.querySelector<HTMLAnchorElement>('#send')!
const print = document.querySelector<HTMLButtonElement>('#print')!
const progress = panel.querySelector<HTMLElement>('.progress')!
const meter = progress.querySelector<HTMLElement>('.meter div')!
const sets = [...panel.querySelectorAll<HTMLElement>('.doc-set')]
const mode = panel.querySelector<HTMLSelectElement>('select')
const mr = document.documentElement.lang === 'mr-IN'
const prefix = 'og-list-v2-' + panel.dataset.id
let items: HTMLInputElement[] = []
let key = ''
function update(save: boolean) {
  const ready = items.filter((x) => x.checked)
  progress.querySelector('strong')!.textContent = mr
    ? items.length.toLocaleString('mr-IN') +
      ' पैकी ' +
      ready.length.toLocaleString('mr-IN') +
      ' तयार'
    : ready.length + ' of ' + items.length + ' ready'
  meter.style.width = (100 * ready.length) / items.length + '%'
  const group = (list: HTMLInputElement[]) =>
    list.map((x) => '• ' + x.dataset.text).join('\n') || (mr ? 'एकही नाही' : 'None')
  const msg = [
    send.dataset.service,
    mode?.selectedOptions[0]?.text,
    mr ? 'तयार' : 'Ready',
    group(ready),
    mr ? 'बाकी' : 'Still needed',
    group(items.filter((x) => !x.checked)),
  ]
    .filter(Boolean)
    .join('\n')
  send.href = send.dataset.url + '?text=' + encodeURIComponent(msg)
  if (save)
    try {
      localStorage.setItem(key, JSON.stringify(items.map((x) => x.checked)))
    } catch {}
}
function restore() {
  const n = mode?.selectedIndex || 0
  key = prefix + '-' + n
  sets.forEach((s, i) => (s.hidden = i !== n))
  items = Array.from(sets[n].querySelectorAll('input'))
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    items.forEach((x, i) => (x.checked = saved[i] === true))
  } catch {}
  update(false)
}
if (mode) {
  mode.parentElement!.hidden = false
  try {
    const n = Number(localStorage.getItem(prefix))
    if (sets[n]) mode.selectedIndex = n
  } catch {}
  mode.addEventListener('change', () => {
    try {
      localStorage.setItem(prefix, mode.value)
    } catch {}
    restore()
  })
}
progress.hidden = print.hidden = false
panel.addEventListener('change', (e) => {
  if (e.target !== mode) update(true)
})
progress.querySelector('button')!.addEventListener('click', () => {
  items.forEach((x) => (x.checked = false))
  update(true)
})
print.addEventListener('click', () => window.print())
restore()
window.addEventListener('pageshow', restore)
export {}
