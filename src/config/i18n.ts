import type { Lang } from './shop'
export const paths = {
  home: { mr: '/', en: '/en/' },
  services: { mr: '/seva/', en: '/en/services/' },
  guide: { mr: '/mahiti/pravesh-kagadpatre/', en: '/en/guides/admission-documents/' },
  help: { mr: '/madat/', en: '/en/help/' },
  about: { mr: '/amchyabaddal/', en: '/en/about/' },
  contact: { mr: '/sampark/', en: '/en/contact/' },
  privacy: { mr: '/gopaniyata/', en: '/en/privacy/' },
  error: { mr: '/404', en: '/404' },
}
export type Page = keyof typeof paths
export const nav = ['services', 'help', 'about', 'contact'] as const
export const words = {
  home: ['मुख्यपृष्ठ', 'Home'],
  services: ['सेवा', 'Services'],
  guide: ['प्रवेशासाठी लागणारे दाखले', 'Certificates needed for admission'],
  help: ['मदत', 'Help'],
  about: ['आमच्याबद्दल', 'About'],
  contact: ['संपर्क', 'Contact'],
  privacy: ['गोपनीयता', 'Privacy'],
  all: ['सर्व सेवा', 'All services'],
  map: ['नकाशावर पाहा', 'Get directions'],
  ask: ['WhatsApp वर विचारा', 'Ask on WhatsApp'],
  days: ['दिवस', 'days'],
  time: ['शासकीय मुदत', 'Government time limit'],
  docs: ['लागणारी कागदपत्रे', 'Documents needed'],
  cost: [
    'शुल्क लागू असल्यास अर्ज करण्याआधी तपशील विचारा.',
    'Ask for a breakdown of any fees before you start.',
  ],
  delay: [
    'ही मुदत शासकीय कार्यालयासाठी आहे. त्रुटी असल्यास जास्त वेळ लागू शकतो.',
    'This limit applies to the government office. Errors in the application can add time.',
  ],
  usual: [
    'ही सर्वसाधारण यादी आहे. तुमच्या अर्जानुसार आणखी कागदपत्रे लागू शकतात.',
    'This is the usual list. Your case may need other documents.',
  ],
  disclaimer: [
    'ओम गायत्री मल्टीसर्व्हिसेस हे खासगीरित्या चालवले जाणारे सेवा केंद्र आहे. ही शासकीय वेबसाइट नाही. दाखले संबंधित शासकीय कार्यालय देते.',
    'Om Gayatri Multi Services is a privately run service centre. This is not a government website. Certificates are issued by the government office concerned.',
  ],
  portal: ['अधिकृत आपले सरकार पोर्टल', 'Official Aaple Sarkar portal'],
  certificates: ['दाखले', 'Certificates'],
  aadhaar: ['आधार', 'Aadhaar'],
  ration: ['रेशन कार्ड', 'Ration card'],
  business: ['पॅन व व्यवसाय', 'PAN & business'],
  schemes: ['योजना आणि कार्ड', 'Schemes and cards'],
  counter: ['काउंटरवरील सेवा', 'At the counter'],
}
export const translate = (lang: Lang) => (key: keyof typeof words) =>
  words[key][lang === 'mr' ? 0 : 1]
export const other = (lang: Lang) => (lang === 'mr' ? 'en' : 'mr')
