const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..', 'client')
const publicDir = path.join(root, 'public', 'destinations')
const imageUrls = fs.readFileSync(path.join(root, 'src', 'data', 'imageUrls.ts'), 'utf8')
const destinations = fs.readFileSync(path.join(root, 'src', 'data', 'destinations.ts'), 'utf8')
const hotels = fs.readFileSync(path.join(root, 'src', 'data', 'hotels.ts'), 'utf8')

const localRefs = [...imageUrls.matchAll(/local\('([^']+)'\)/g)].map((m) => m[1])
const destIds = [...destinations.matchAll(/id: '([^']+)'/g)].map((m) => m[1])
const hotelDestIds = [...hotels.matchAll(/destinationId: '([^']+)'/g)].map((m) => m[1])

let errors = 0

console.log('=== Local image files ===')
for (const name of new Set(localRefs)) {
  const file = path.join(publicDir, name)
  if (!fs.existsSync(file)) {
    console.log('FAIL missing:', name)
    errors++
  } else {
    const size = fs.statSync(file).size
    if (size < 5000) {
      console.log('WARN small file:', name, size)
    }
  }
}
console.log(`OK ${new Set(localRefs).size} unique local images checked`)

console.log('\n=== Destinations ===')
console.log(`Count: ${destIds.length}`)

console.log('\n=== Hotels destination links ===')
for (const id of new Set(hotelDestIds)) {
  if (!destIds.includes(id)) {
    console.log('FAIL hotel links to unknown destination:', id)
    errors++
  }
}
console.log(`OK ${hotelDestIds.length} hotels, ${new Set(hotelDestIds).size} destinations covered`)

const uncovered = destIds.filter((id) => !hotelDestIds.includes(id))
if (uncovered.length) console.log('INFO destinations without hotels:', uncovered.join(', '))

console.log('\n=== Dist build output ===')
const distDir = path.join(root, 'dist', 'destinations')
if (!fs.existsSync(distDir)) {
  console.log('FAIL dist/destinations missing - run npm run build')
  errors++
} else {
  const distCount = fs.readdirSync(distDir).length
  const publicCount = fs.readdirSync(publicDir).length
  console.log(`public: ${publicCount} files, dist: ${distCount} files`)
  if (distCount !== publicCount) {
    console.log('FAIL dist image count mismatch')
    errors++
  }
}

console.log('\n=== Netlify config ===')
const netlify = fs.readFileSync(path.join(root, '..', 'netlify.toml'), 'utf8')
if (!netlify.includes('base = "client"')) errors++
if (!netlify.includes('publish = "dist"')) errors++
console.log(errors ? 'netlify.toml issues found' : 'OK netlify.toml')

console.log('\n=== Result ===')
if (errors) {
  console.log(`FAILED with ${errors} error(s)`)
  process.exit(1)
}
console.log('ALL CHECKS PASSED - ready for GitHub + Netlify')
