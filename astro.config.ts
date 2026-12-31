import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { shop, LIVE } from './src/config/shop'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

if (!LIVE) console.warn('Preview build: LIVE=false. All pages are noindex.')
await mkdir('public', { recursive: true })
await sharp('src/assets/images/shopfront.png')
  .resize(1200, 630, { position: 'north' })
  .jpeg({ quality: 85 })
  .toFile('public/share.jpg')
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  site: shop.domain,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
})
