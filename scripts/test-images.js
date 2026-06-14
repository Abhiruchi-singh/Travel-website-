const delay = (ms) => new Promise((r) => setTimeout(r, ms))
const pex = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`
const uns = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`

const urls = {
  jaisalmer_camel: pex(912050),
  jaisalmer_sand: pex(1024975),
  jaisalmer_sand2: pex(1366919),
  ladakh_mtn: uns('1626621341517-bbf3d9990a23'),
  ladakh_lake: uns('1506905925346-21bda4d32df4'),
  ladakh_bike1: uns('1477587458883-47145ed94245'),
  ladakh_bike2: uns('1518548419970-58e3b4079ab2'),
  ladakh_bike3: uns('1464822759023-fed622ff2c3b'),
  ladakh_bike4: uns('1548013146-72479768bada'),
  ladakh_stone1: pex(1784591),
  ladakh_stone2: pex(1365425),
  ladakh_stone3: uns('1578662996442-48f60103fc96'),
  ladakh_bike5: pex(163407),
  ladakh_bike6: pex(248547),
  ladakh_bike7: pex(2872416),
  ladakh_bike8: pex(579329),
}

async function test(name, url) {
  try {
    const r = await fetch(url, {
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    })
    console.log(name, r.status, r.headers.get('content-type')?.slice(0, 20))
  } catch {
    console.log(name, 'fail')
  }
}

;(async () => {
  for (const [k, u] of Object.entries(urls)) {
    await test(k, u)
    await delay(300)
  }
})()
