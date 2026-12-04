import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const P = { menu: 'menu', hero: 'hero', category: 'category', venue: 'venue' }
const lines = readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean)

for (const line of lines) {
  const [name, url] = line.split('|').map(s => s.trim())
  if (!name || !url) continue
  const dir = name.startsWith('hero') ? 'hero' : name.startsWith('category') ? 'category' : name.startsWith('venue') ? 'venue' : 'menu'
  const outDir = path.join(ROOT, 'public', 'images', dir)
  mkdirSync(outDir, { recursive: true })
  const dest = path.join(outDir, name)
  if (existsSync(dest)) { console.log('SKIP ' + name); continue }
  try {
    const u = url.replace('w=3000', 'w=1600&h=1200&fit=crop')
    const res = await fetch(u, { headers: { 'user-agent': 'DineFlow/1.0' } })
    if (!res.ok) throw new Error('http ' + res.status)
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
    console.log('OK  ' + dir + '/' + name + ' ' + Math.round(res.headers.get('content-length')/1024) + 'KB')
  } catch (e) {
    console.log('ERR ' + name + ' ' + e.message)
  }
  await new Promise(r => setTimeout(r, 200))
}
