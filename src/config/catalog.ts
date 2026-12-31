import { getCollection, type CollectionEntry } from 'astro:content'
import { other, paths } from './i18n'
import type { Lang } from './shop'
export type Service = CollectionEntry<'services'>['data']
export type Guide = CollectionEntry<'guides'>['data']
const order = [
  'income',
  'aadhaar',
  'voter',
  'domicile',
  'pan',
  'ration',
  'senior',
  'eshram',
  'life',
  'caste',
  'layer',
  'residence',
  'gazette',
  'shop',
  'udyam',
  'ayushman',
  'vishwakarma',
  'electricity',
  'transfer',
  'print',
  'lamination',
]
const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length)
export const all = (await getCollection('services'))
  .map((x) => x.data)
  .sort((a, b) => rank(a.id) - rank(b.id))
export const guides = (await getCollection('guides')).map((x) => x.data)
export function lookup(id: string, lang: Lang) {
  const found = all.filter((x) => x.id === id && x.lang === lang)
  if (found.length !== 1) throw Error('Missing or duplicate translation: ' + lang + '/' + id)
  return found[0]
}
export const url = (s: Service) => paths.services[s.lang] + s.slug + '/'
export const searchWords = (s: Service) =>
  [s, lookup(s.id, other(s.lang))].flatMap((x) => [x.title, x.searchTitle, ...x.keywords]).join(' ')
for (const s of all) {
  const pair = lookup(s.id, other(s.lang))
  const shape = (x: Service) =>
    [x.documents.length, ...x.variants.map((v) => v.documents.length)].join(',')
  if (shape(s) !== shape(pair) || !!s.mode !== !!s.variants.length)
    throw Error('Check translation or variants: ' + s.id)
  if (s.group !== 'counter' && s.sources.length === 0) throw Error('Source missing: ' + s.id)
  for (const ref of s.related) lookup(ref, s.lang)
}
if (new Set(all.map(url)).size !== all.length) throw Error('Duplicate service URL')
if (guides.length !== 2 || new Set(guides.map((g) => g.lang)).size !== 2)
  throw Error('Admission guide translation missing')
const pending = all.filter((x) => !x.approved)
if (pending.length)
  console.warn('Shop review needed: ' + [...new Set(pending.map((x) => x.id))].join(', '))
