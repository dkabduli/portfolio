// Draws the 1200x630 link-preview image for every page in src/data/pageMeta.js into public/og/.
// Usage: npm run og:images   (needs Playwright's Chromium: npx playwright install chromium)
import { mkdirSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { PAGES } from '../src/data/pageMeta.js'

const dataUri = (path, type) => `data:${type};base64,${readFileSync(new URL(`../public/${path}`, import.meta.url)).toString('base64')}`
const display = dataUri('fonts/space-grotesk.woff2', 'font/woff2')
const body = dataUri('fonts/inter.woff2', 'font/woff2')

const html = ({ heading, label, text, image, contain }) => `<!doctype html><style>
@font-face{font-family:D;src:url(${display});font-weight:500 700}
@font-face{font-family:B;src:url(${body});font-weight:400 600}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#fff;color:#0a0a0a;font-family:B;padding:44px 56px 56px 44px}
.card{height:100%;border:5px solid #0a0a0a;box-shadow:14px 14px 0 #1f3fd6;display:grid;grid-template-columns:1fr 430px}
.copy{padding:48px 44px;display:flex;flex-direction:column;min-width:0}
.label{align-self:flex-start;background:#1f3fd6;color:#fff;font-weight:600;font-size:25px;padding:8px 16px}
h1{font-family:D;font-weight:700;font-size:${heading.length > 24 ? 58 : 70}px;line-height:1.02;letter-spacing:-.03em;margin-top:30px}
p{font-size:28px;line-height:1.4;margin-top:24px;color:#262626}
.foot{margin-top:auto;font-weight:600;font-size:23px}
.pic{border-left:5px solid #0a0a0a;background:${contain ? '#fff' : '#0a0a0a'};min-width:0;overflow:hidden}
.pic img{width:100%;height:100%;object-fit:${contain ? 'contain' : 'cover'};padding:${contain ? 24 : 0}px;display:block}
</style><div class="card"><div class="copy"><span class="label">${label.replace('&', '&amp;')}</span><h1>${heading}</h1><p>${text}</p>
<div class="foot">${heading.startsWith('Abdul') ? 'dkabduli.github.io/portfolio' : 'Abdul Rehman Baseem'}</div></div>
<div class="pic"><img src="${dataUri(`images/${image}`, 'image/webp')}"></div></div>`

mkdirSync(new URL('../public/og/', import.meta.url), { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const { og, card } of PAGES) {
  if (!card) continue
  await page.setContent(html(card), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const clipped = await page.evaluate(() => {
    const foot = document.querySelector('.foot').getBoundingClientRect()
    return document.querySelector('p').getBoundingClientRect().bottom > foot.top || foot.bottom > 570
  })
  if (clipped) throw new Error(`${og}: text does not fit`)
  await page.screenshot({ path: new URL(`../public/og/${og}.png`, import.meta.url).pathname })
  console.log(`public/og/${og}.png`)
}
await browser.close()
