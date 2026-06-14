const fs = require('fs')
const path = require('path')

const dir = path.join(__dirname, '../client/public/destinations')
fs.mkdirSync(dir, { recursive: true })

const files = [
  'Golden_Temple_India.jpg',
  'Stone_Chariot_Hampi.jpg',
  'Jagannath_Temple,_Puri.jpg',
  'Virupaksha_Temple,_Hampi.jpg',
  'Tsomgo_Lake,_Sikkim.jpg',
  'Nilgiri_Mountain_Railway.jpg',
]

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

async function getThumbUrl(filename) {
  const u =
    'https://en.wikipedia.org/w/api.php?action=query&titles=File:' +
    encodeURIComponent(filename) +
    '&prop=imageinfo&iiprop=url|thumburl&iiurlwidth=1280&format=json'
  const r = await fetch(u)
  const j = await r.json()
  const page = Object.values(j.query.pages)[0]
  if (page.missing) return null
  const info = page.imageinfo?.[0]
  return info?.thumburl || info?.url || null
}

async function download(name, url) {
  const safe = name.replace(/[^a-z0-9_-]/gi, '-').toLowerCase()
  const out = path.join(dir, safe + '.jpg')
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  const buf = Buffer.from(await r.arrayBuffer())
  fs.writeFileSync(out, buf)
  return { file: `/destinations/${safe}.jpg`, size: buf.length }
}

;(async () => {
  for (const name of files) {
    await delay(3000)
    try {
      const url = await getThumbUrl(name)
      if (!url) {
        console.log('MISSING', name)
        continue
      }
      await delay(2000)
      const result = await download(name, url)
      console.log('OK', name, result.file, result.size)
    } catch (e) {
      console.log('FAIL', name, e.message)
    }
  }
})()
