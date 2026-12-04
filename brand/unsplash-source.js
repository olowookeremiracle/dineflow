#!/usr/bin/env node
// Source one Unsplash photo per dish topic: search -> pick -> download.
// Usage: node unsplash-source.js
// Output: public/images/menu/<slug>.jpg + a manifest line appended to
//         public/images/menu/_source.json
import { fileURLToPath } from 'node:url'
import { mkdirSync, writeFileSync, readFileSync, appendFileSync, existsSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'menu')
const MANIFEST = path.join(OUT_DIR, '_source.json')
mkdirSync(OUT_DIR, { recursive: true })

// topic -> { q: search query, out: filename }
const TOPICS = [
  { out: 'buttermilk-pancakes.jpg', q: 'buttermilk pancakes berries' },
  { out: 'avocado-toast.jpg', q: 'avocado toast sourdough breakfast' },
  { out: 'eggs-scramble.jpg', q: 'scrambled eggs sourdough breakfast' },
  { out: 'shakshuka.jpg', q: 'shakshuka eggs tomato' },
  { out: 'greek-yogurt-granola.jpg', q: 'yogurt granola berries bowl' },
  { out: 'chicken-sandwich.jpg', q: 'grilled chicken sandwich lettuce' },
  { out: 'fish-tacos.jpg', q: 'fish tacos lime' },
  { out: 'grain-bowl.jpg', q: 'grain bowl quinoa vegetables' },
  { out: 'roast-beef-baguette.jpg', q: 'roast beef sandwich baguette' },
  { out: 'tomato-basil-soup.jpg', q: 'tomato basil soup bowl' },
  { out: 'charred-octopus.jpg', q: 'charred octopus plate restaurant' },
  { out: 'pan-seared-salmon.jpg', q: 'pan seared salmon vegetables' },
  { out: 'dry-aged-ribeye.jpg', q: 'dry aged ribeye steak' },
  { out: 'roast-half-chicken.jpg', q: 'roast chicken whole plate' },
  { out: 'mushroom-risotto.jpg', q: 'mushroom risotto plate' },
  { out: 'tagliatelle-ragu.jpg', q: 'tagliatelle pasta bolognese' },
  { out: 'espresso.jpg', q: 'espresso coffee cup dark' },
  { out: 'matcha-latte.jpg', q: 'matcha latte iced glass' },
  { out: 'cold-brew.jpg', q: 'cold brew coffee glass ice' },
  { out: 'sparkling-citrus.jpg', q: 'sparkling citrus drink glass' },
  { out: 'house-red.jpg', q: 'red wine glass dark' },
  { out: 'basque-cheesecake.jpg', q: 'basque cheesecake burnt' },
  { out: 'chocolate-tart.jpg', q: 'dark chocolate tart' },
  { out: 'olive-oil-gelato.jpg', q: 'olive oil gelato scoop' },
]

async function search(query, count = 8) {
  const url =
    'https://unsplash.com/napi/search/photos?query=' +
    encodeURIComponent(query) +
    '&per_page=' + count + '&order_by=relevance'
  const res = await fetch(url, {
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36',
      referer: 'https://unsplash.com/',
    },
  })
  if (res.status === 401) throw new Error('napi 401 - key-gated, cannot search')
  const body = await res.json()
  return (body.results || []).map((p) => ({
    id: p.id,
    w: p.width,
    h: p.height,
    alt: p.alts?.english || p.description || '',
    url: p.urls?.raw || p.links?.download || p.urls?.full,
  }))
}

async function download(src, dest, params = 'w=1400&q=80&fit=max&auto=format') {
  const sep = src.includes('?') ? '&' : '?'
  const res = await fetch(src + sep + params, {
    headers: { 'user-agent': 'DineFlow/1.0' },
  })
  if (!res.ok) throw new Error('download ' + res.status)
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
}

async function main() {
  let manifest = {}
  if (existsSync(MANIFEST)) manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))

  for (const topic of TOPICS) {
    const dest = path.join(OUT_DIR, topic.out)
    const file = path.relative(ROOT, dest).replace(/\\/g, '/')
    if (manifest[file] || existsSync(dest)) {
      if (manifest[topic.out]) continue
    }
    try {
      const results = await search(topic.q)
      // prefer 4:3 landscape and >=1200px wide
      const good = results.filter((r) => r.w >= 1200)
      const pick = good[0] || results[0]
      if (!pick || !pick.url) throw new Error('no result for ' + topic.q)
      await download(pick.url, dest)
      manifest[topic.out] = {
        query: topic.q,
        unsplashUrl: pick.url,
        chosenWidth: pick.w,
        chosenAlt: pick.alt,
      }
      appendFileSync(MANIFEST, JSON.stringify({ [topic.out]: manifest[topic.out] }) + '\n')
      console.log('OK  ' + topic.out + ' <- ' + pick.alt.slice(0, 50))
    } catch (err) {
      console.log('ERR ' + topic.out + ' : ' + err.message)
    }
    await new Promise((r) => setTimeout(r, 2000))
  }
}

main()
