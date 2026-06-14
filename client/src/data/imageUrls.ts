/** Verified working image URLs (local public assets + Pexels + Unsplash + Wikimedia) */
const pex = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const unsplash = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

const local = (name: string) => `/destinations/${name}?v=3`

export const IMG = {
  hero: pex(3581368, 1920, 1080),

  goa: {
    main: pex(1070536),
    g1: pex(1032656, 800, 600),
    g2: pex(1450360, 800, 600),
    g3: pex(1268855, 800, 600),
  },
  jaipur: {
    main: local('jaipur-amber-fort.jpg'),
    g1: local('jaipur-hawa-mahal.jpg'),
    g2: local('jaipur-jal-mahal.jpg'),
    g3: local('jaipur-amber-fort.jpg'),
  },
  manali: {
    main: pex(1365425),
    g1: unsplash('1506905925346-21bda4d32df4', 800, 600),
    g2: pex(1365425, 800, 600),
    g3: pex(1784591, 800, 600),
  },
  kerala: {
    main: pex(2673252),
    g1: pex(2673252, 800, 600),
    g2: unsplash('1578662996442-48f60103fc96', 800, 600),
    g3: pex(460677, 800, 600),
  },
  agra: {
    main: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg',
    g1: unsplash('1564507592333-c60657eea523', 800, 600),
    g2: pex(2506923, 800, 600),
    g3: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/800px-Taj_Mahal_%28Edited%29.jpeg',
  },
  rishikesh: {
    main: pex(2387875),
    g1: pex(3756513, 800, 600),
    g2: pex(6295903, 800, 600),
    g3: pex(2592003, 800, 600),
  },
  darjeeling: {
    main: pex(2123724),
    g1: pex(1563356, 800, 600),
    g2: pex(2123724, 800, 600),
    g3: unsplash('1506905925346-21bda4d32df4', 800, 600),
  },
  andaman: {
    main: pex(457882),
    g1: pex(1450360, 800, 600),
    g2: pex(1268855, 800, 600),
    g3: pex(1070536, 800, 600),
  },
  varanasi: {
    main: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG/1280px-Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG',
    g1: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Evening_Ganga_Aarti_Assi_Ghat%2C_Varanasi_6.jpg/1280px-Evening_Ganga_Aarti_Assi_Ghat%2C_Varanasi_6.jpg',
    g2: pex(3756513, 800, 600),
    g3: pex(2592003, 800, 600),
  },
  ladakh: {
    main: local('ladakh-mountains.jpg'),
    g1: local('ladakh-bike.jpg'),
    g2: local('ladakh-stone.jpg'),
    g3: local('ladakh-lake.jpg'),
  },

  udaipur: {
    main: local('udaipur-palace.jpg'),
    g1: unsplash('1599661046289-e31897846e41', 800, 600),
    g2: unsplash('1596422846543-75c6fc197f07', 800, 600),
    g3: unsplash('1599661046289-e31897846e41', 800, 600),
  },
  jaisalmer: {
    main: local('jaisalmer-camel.jpg'),
    g1: local('jaisalmer-desert.jpg'),
    g2: local('jaisalmer-fort.jpg'),
    g3: local('jaisalmer-camel.jpg'),
  },
  shimla: {
    main: pex(1365425),
    g1: pex(1365425, 800, 600),
    g2: unsplash('1506905925346-21bda4d32df4', 800, 600),
    g3: pex(1784591, 800, 600),
  },
  hampi: {
    main: local('hampi-virupaksha.jpg'),
    g1: local('hampi-stone-chariot.jpg'),
    g2: local('hampi-virupaksha.jpg'),
    g3: local('hampi-stone-chariot.jpg'),
  },
  amritsar: {
    main: local('golden.jpg'),
    g1: local('golden.jpg'),
    g2: local('golden.jpg'),
    g3: local('golden.jpg'),
  },
  ooty: {
    main: local('ooty-lake.jpg'),
    g1: local('nilgiri.jpg'),
    g2: pex(1563356, 800, 600),
    g3: unsplash('1501785888041-af3ef285b470', 800, 600),
  },
  mysore: {
    main: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg',
    g1: pex(2506923, 800, 600),
    g2: pex(3581368, 800, 600),
    g3: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/800px-Mysore_Palace_Morning.jpg',
  },
  coorg: {
    main: pex(2123724),
    g1: pex(1563356, 800, 600),
    g2: pex(2123724, 800, 600),
    g3: pex(1365425, 800, 600),
  },
  gangtok: {
    main: local('gangtok-tsomgo.jpg'),
    g1: unsplash('1518548419970-58e3b4079ab2', 800, 600),
    g2: unsplash('1464822759023-fed622ff2c3b', 800, 600),
    g3: local('gangtok-tsomgo.jpg'),
  },
  puri: {
    main: local('jagannath.jpg'),
    g1: local('jagannath.jpg'),
    g2: local('jagannath.jpg'),
    g3: local('jagannath.jpg'),
  },

  hotel: {
    luxury1: unsplash('1582719478250-c89cae4dc85b'),
    luxury2: unsplash('1571896349842-33c89424de2d'),
    luxury3: unsplash('1566073771259-6a8506099945'),
    pool: pex(261102),
    room: pex(271624),
    resort: pex(289296),
    spa: unsplash('1540555700478-4be289fbecef'),
    palace: pex(2506923),
    mountain: pex(1365425),
    beach: pex(457882),
    budget: pex(164595),
    budget2: pex(338504),
  },
} as const

export const FALLBACK_IMAGE = pex(3581368, 800, 600)
