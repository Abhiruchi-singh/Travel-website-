const delay = (ms) => new Promise((r) => setTimeout(r, ms))
const uns = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`
const pex = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`
const wiki = (path) => `https://upload.wikimedia.org/wikipedia/commons/${path}`

const urls = {
  rishikesh_raft: pex(2387875),
  rishikesh_raft2: pex(3756513),
  rishikesh_ganga: pex(6295903),
  udaipur1: uns('1599661046289-e31897846e41'),
  udaipur2: uns('1596422846543-75c6fc197f07'),
  jaisalmer_camel: pex(912050),
  jaisalmer_sand: pex(1024975),
  ladakh_mtn: uns('1626621341517-bbf3d9990a23'),
  ladakh_lake: uns('1506905925346-21bda4d32df4'),
  ladakh_sand: pex(1366919),
  hampi_wiki: wiki('b/b5/Virupaksha_Temple_at_Hampi.JPG'),
  hampi_wiki2: wiki('1/1e/Stone_Chariot_Hampi.jpg'),
  golden_wiki: wiki('4/48/Golden_Temple_at_night_%28Amritsar%29.jpg'),
  golden_wiki2: wiki('0/0e/Golden_Temple_India.jpg'),
  jagannath_wiki: wiki('0/04/Jagannath_Temple%2C_Puri.jpg'),
  ooty_wiki: wiki('4/46/Ooty_lake.jpg'),
  ooty_train: wiki('5/5c/Nilgiri_Mountain_Railway_Ooty.jpg'),
  gangtok_tsomgo: wiki('6/6e/Tsomgo_Lake%2C_Sikkim.jpg'),
  ooty_pex: pex(1563356),
  ooty_uns: uns('1501785888041-af3ef285b470'),
  gangtok1: uns('1518548419970-58e3b4079ab2'),
  gangtok2: uns('1464822759023-fed622ff2c3b'),
  gangtok3: uns('1548013146-72479768bada'),
  hampi_pex: pex(2581922),
}

async function test(name, url) {
  try {
    const r = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    })
    console.log(name, r.status)
  } catch {
    console.log(name, 'fail')
  }
}

;(async () => {
  for (const [k, u] of Object.entries(urls)) {
    await test(k, u)
    await delay(400)
  }
})()
