// Writes one HTML file per page and language into dist/, plus 404, robots.txt and sitemap.xml.
// Canonical URLs need the live domain: set SITE_URL (Vercel provides its own fallback).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { PAGES, getJsonLd, getMeta, localizePath, render } from '../dist-ssr/entry-server.js'

const domain = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
const siteUrl = domain && (/^https?:\/\//.test(domain) ? domain : `https://${domain}`).replace(/\/+$/, '')
if (!siteUrl) console.warn('⚠ SITE_URL is not set: canonical, hreflang, share image, JSON-LD and sitemap.xml are skipped.')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const abs = (path, lang) => siteUrl + localizePath(path, lang)
const alternates = (path) => [['en', abs(path, 'en')], ['tr', abs(path, 'tr')], ['x-default', abs(path, 'en')]]

const template = await readFile('dist/index.html', 'utf8')

function page(url) {
  const m = getMeta(url)
  const head = [`<title>${esc(m.title)}</title>`]
  if (!m.found) {
    head.push('<meta name="robots" content="noindex" />')
  } else {
    head.push(
      `<meta name="description" content="${esc(m.description)}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="BISI Summer Camp" />',
      `<meta property="og:title" content="${esc(m.title)}" />`,
      `<meta property="og:description" content="${esc(m.description)}" />`,
      `<meta property="og:locale" content="${m.lang === 'tr' ? 'tr_TR' : 'en_GB'}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
    )
    if (siteUrl) {
      head.push(
        `<link rel="canonical" href="${abs(m.path, m.lang)}" />`,
        ...alternates(m.path).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`),
        `<meta property="og:url" content="${abs(m.path, m.lang)}" />`,
        `<meta property="og:image" content="${siteUrl}/og-image.jpg" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<script type="application/ld+json">${JSON.stringify(getJsonLd(url, siteUrl)).replace(/</g, '\\u003c')}</script>`,
      )
    }
  }
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${m.lang}"`)
    .replace(/<title>.*?<\/title>/s, () => head.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`)
}

const urls = PAGES.flatMap((p) => [localizePath(p, 'en'), localizePath(p, 'tr')])
for (const url of urls) {
  const file = `dist${url === '/' ? '' : url}/index.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(url))
}
await writeFile('dist/404.html', page('/404'))

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`)
if (siteUrl) {
  const entries = PAGES.flatMap((p) => ['en', 'tr'].map((lang) =>
    `  <url>\n    <loc>${abs(p, lang)}</loc>\n${alternates(p).map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}" />`).join('\n')}\n  </url>`))
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`)
}
await rm('dist-ssr', { recursive: true, force: true })
console.log(`✓ prerendered ${urls.length} pages + 404`)
