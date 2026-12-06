// Per-page titles, descriptions and structured data.
// Used at build time by scripts/prerender.mjs and in the browser on navigation.

export const PAGES = ['/', '/alkent', '/bahcesehir', '/camlica']

const meta = {
  en: {
    '/': {
      title: 'English Summer Camp in Istanbul | British School Istanbul',
      description: 'English summer camp in Istanbul for ages 4–13: lessons with foreign teachers, sports, swimming and art at The British School Istanbul. Explore our campuses.',
    },
    '/alkent': {
      title: 'Alkent Summer Camp, Büyükçekmece | British School Istanbul',
      description: 'Full-day English summer school at our Alkent campus in Büyükçekmece, Istanbul, for ages 4–13. Daily swimming, sports and workshops. See schedule and fees.',
    },
    '/bahcesehir': {
      title: 'Bahçeşehir English Summer Camp | British School Istanbul',
      description: 'Full-day English summer school at our Bahçeşehir campus in Istanbul for ages 4–13: English lessons, sports, workshops and field trips. See schedule and fees.',
    },
    '/camlica': {
      title: 'Çamlıca Summer Camp, Üsküdar | British School Istanbul',
      description: 'Full-day English summer school at our Çamlıca campus in Üsküdar, Istanbul, for ages 4–13. Daily swimming, sports and workshops. See schedule and fees.',
    },
    404: { title: 'Page not found | The British School Istanbul', description: '' },
  },
  tr: {
    '/': {
      title: 'İstanbul İngilizce Yaz Okulu | The British School Istanbul',
      description: 'İstanbul’da 4–13 yaş için İngilizce yaz okulu: yabancı öğretmenlerle İngilizce, spor, yüzme ve sanat. The British School Istanbul kampüslerini keşfedin.',
    },
    '/alkent': {
      title: 'Alkent Yaz Okulu, Büyükçekmece | British School Istanbul',
      description: 'Büyükçekmece Alkent kampüsünde 4–13 yaş için tam gün İngilizce yaz okulu. Her gün yüzme, spor ve yaratıcı atölyeler. Program ve ücretleri inceleyin.',
    },
    '/bahcesehir': {
      title: 'Bahçeşehir İngilizce Yaz Okulu | British School Istanbul',
      description: 'Bahçeşehir kampüsünde 4–13 yaş için tam gün İngilizce yaz okulu: İngilizce dersleri, spor, atölyeler ve geziler. Program ve ücretleri inceleyin.',
    },
    '/camlica': {
      title: 'Çamlıca Yaz Okulu, Üsküdar | The British School Istanbul',
      description: 'Üsküdar Çamlıca kampüsünde 4–13 yaş için tam gün İngilizce yaz okulu. Her gün yüzme, spor ve yaratıcı atölyeler. Program ve ücretleri inceleyin.',
    },
    404: { title: 'Sayfa bulunamadı | The British School Istanbul', description: '' },
  },
}

const campusNames = { '/alkent': 'Alkent', '/bahcesehir': 'Bahçeşehir', '/camlica': 'Çamlıca' }

/** '/tr/alkent/' → { lang: 'tr', path: '/alkent' } */
export function splitPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/tr') return { lang: 'tr', path: '/' }
  if (clean.startsWith('/tr/')) return { lang: 'tr', path: clean.slice(3) }
  return { lang: 'en', path: clean }
}

/** ('/#sss', 'tr') → '/tr#sss' */
export function localizePath(path, lang) {
  if (lang !== 'tr') return path
  return path.startsWith('/#') || path === '/' ? `/tr${path.slice(1)}` : `/tr${path}`
}

export function getMeta(pathname) {
  const { lang, path } = splitPath(pathname)
  const found = PAGES.includes(path)
  return { lang, path, found, ...meta[lang][found ? path : 404] }
}

export function getJsonLd(pathname, siteUrl) {
  const { lang, path, found, title, description } = getMeta(pathname)
  if (!found || !siteUrl) return null
  const url = (p) => siteUrl + localizePath(p, lang)
  const graph = [
    {
      '@type': 'EducationalOrganization',
      '@id': `${siteUrl}/#organization`,
      name: 'The British School Istanbul',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/icon-192.png`,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'BISI Summer Camp',
      url: `${siteUrl}/`,
      inLanguage: ['en', 'tr'],
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'WebPage',
      url: url(path),
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
  ]
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'tr' ? 'Anasayfa' : 'Home', item: url('/') },
        { '@type': 'ListItem', position: 2, name: campusNames[path], item: url(path) },
      ],
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
