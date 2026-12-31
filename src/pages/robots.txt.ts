import { shop } from '../config/shop'
export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: ' + shop.domain + '/sitemap-index.xml\n')
}
