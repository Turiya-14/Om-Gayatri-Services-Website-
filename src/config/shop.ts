export const LIVE = false
export type Lang = 'mr' | 'en'
export const shop = {
  name: { mr: 'ओम गायत्री मल्टीसर्व्हिसेस', en: 'Om Gayatri Multi Services' },
  alias: { mr: 'सेतु कार्यालय, सिडको', en: 'Setu Karyalay, CIDCO' },
  address: {
    mr: 'शॉप नं. १, महाराणा प्रताप पुतळ्यासमोर, महाराणा प्रताप चौक, सिडको, नाशिक, महाराष्ट्र ४२२००९',
    en: 'Shop No. 1, opp. Maharana Pratap statue, Maharana Pratap Chowk, CIDCO, Nashik, Maharashtra 422009',
  },
  phone: '070589 30730',
  tel: 'tel:+917058930730',
  whatsapp: '917058930730',
  map: 'https://maps.app.goo.gl/RkdaUMUUXGfWKp1S9',
  channel: 'https://whatsapp.com/channel/0029VauqYZ3FCCodnqpOdJ0p',
  review: 'https://g.page/r/CS7MCRQr_mI7ECE/review',
  portal: 'https://aaplesarkar.mahaonline.gov.in/en',
  domain: 'https://omgayatrimultiservices.online',
  cscId: null,
  hours: null as null | Record<string, [string, string]>,
  email: null,
  owner: null,
  charges: null,
}
export const wa = (message = '') =>
  'https://wa.me/' + shop.whatsapp + (message ? '?text=' + encodeURIComponent(message) : '')
