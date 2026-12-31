const form = document.querySelector<HTMLFormElement>('.search')!
const field = form.querySelector('input')!
const results = document.querySelector<HTMLElement>('#results')!
const empty = form.querySelector<HTMLElement>('#empty')!
const ask = empty.querySelector('a')!,
  base = ask.href
const mr = document.documentElement.lang === 'mr-IN'
const normalize = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]/gu, '')
const rows = Array.from(results.querySelectorAll<HTMLElement>('[data-words]'), (row) => ({
  row,
  words: normalize(row.dataset.words!),
}))
const btns = Array.from(results.querySelectorAll<HTMLButtonElement>('[data-filter]'))
const more = results.querySelector<HTMLElement>('.more')
const heading = results.querySelector('h2')!,
  title = heading.textContent
const start = more ? 'popular' : 'all'
let group = start
function filter() {
  const value = field.value.trim(),
    q = normalize(value)
  let count = 0
  const initial = group === 'popular' && !value
  for (const { row, words } of rows) {
    const match = value
      ? !!q &&
        (words.includes(q) ||
          value
            .toLowerCase()
            .split(/\s+/)
            .every((x) => normalize(x) && words.includes(normalize(x))))
      : initial || group === 'all' || row.dataset.group === group
    row.hidden = !match || (initial && count >= 9)
    if (match) count++
  }
  for (const btn of btns) btn.setAttribute('aria-pressed', String(btn.dataset.filter === group))
  if (more) more.hidden = !initial
  empty.hidden = count !== 0
  ask.href = base + '?text=' + encodeURIComponent(value)
  form.querySelector('[role=status]')!.textContent = mr
    ? 'सेवा सापडल्या ' + count
    : count + ' services found'
  heading.textContent = value ? (mr ? 'शोध परिणाम' : 'Search results') + ' (' + count + ')' : title
}
results.querySelector<HTMLElement>('.filters')!.hidden = false
btns.forEach((btn) =>
  btn.addEventListener('click', () => {
    group = btn.dataset.filter!
    field.value = ''
    filter()
  }),
)
function go() {
  if (!empty.hidden) {
    ask.focus()
    return
  }
  results.scrollIntoView({ block: 'start' })
  results.querySelector<HTMLAnchorElement>('li:not([hidden]) a')?.focus({ preventScroll: true })
}
field.addEventListener('input', () => {
  group = field.value.trim() ? 'all' : start
  filter()
})
field.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    go()
  }
})
form.addEventListener('submit', (e) => {
  e.preventDefault()
  go()
})
field.value = new URLSearchParams(location.search).get('q') || field.value
filter()
window.addEventListener('pageshow', filter)
export {}
