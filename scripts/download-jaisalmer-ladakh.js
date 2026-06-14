const fs = require('fs')
const path = require('path')

const dir = path.join(__dirname, '../client/public/destinations')
fs.mkdirSync(dir, { recursive: true })

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

async function getImageUrl(filename) {
  const api =
    'https://en.wikipedia.org/w/api.php?action=query&titles=File:' +
    encodeURIComponent(filename) +
    '&prop=imageinfo&iiprop=url|thumburl&iiurlwidth=1280&format=json'
  const res = await fetch(api, { headers: { 'User-Agent': 'BharatYatra/1.0' } })
  const json = await res.json()
  const page = Object.values(json.query.pages)[0]
  if (page.missing) return null
  const info = page.imageinfo?.[0]
  return info?.thumburl || info?.url || null
}

async function download(outName, wikiFile) {
  await delay(4000)
  const url = await getImageUrl(wikiFile)
  if (!url) throw new Error(`No URL for ${wikiFile}`)
  await delay(3000)
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(path.join(dir, outName), buf)
  return buf.length
}

const files = [
  ['jaisalmer-camel.jpg', 'Camel in desert.JPG'],
  ['jaisalmer-desert.jpg', 'Sam_Sand_Dunes.jpg'],
  ['jaisalmer-dunes.jpg', 'Jaisalmer_Fort.jpg'],
  ['ladakh-bike.jpg', 'Man on a motorcycle in Ladakh.jpg'],
  ['ladakh-mountains.jpg', 'Blue Pangong lake, Ladakh.jpg'],
  ['ladakh-stone.jpg', 'Desert View Near Pang Ladakh-5.jpg'],
  ['ladakh-lake.jpg', 'Khardung_La.jpg'],
]

;(async () => {
  for (const [out, wiki] of files) {
    try {
      const size = await download(out, wiki)
      console.log('OK', out, wiki, size)
    } catch (e) {
      console.log('FAIL', out, e.message)
    }
  }
})()
