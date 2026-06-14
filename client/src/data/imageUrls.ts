/** Verified working image URLs (Pexels + Wikimedia + Unsplash) */
const pex = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const unsplash = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const IMG = {
  hero: pex(3581368, 1920, 1080),

  goa: {
    main: pex(1070536),
    g1: pex(1032656, 800, 600),
    g2: pex(1450360, 800, 600),
    g3: pex(1268855, 800, 600),
  },
  jaipur: {
    main: pex(3581368),
    g1: pex(2506923, 800, 600),
    g2: unsplash('1564507592333-c60657eea523', 800, 600),
    g3: pex(3581368, 800, 600),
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
    main: pex(6295903),
    g1: unsplash('1548013146-72479768bada', 800, 600),
    g2: pex(6295903, 800, 600),
    g3: unsplash('1506905925346-21bda4d32df4', 800, 600),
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
    main: pex(1006989),
    g1: unsplash('1548013146-72479768bada', 800, 600),
    g2: pex(1006989, 800, 600),
    g3: pex(6295903, 800, 600),
  },
  ladakh: {
    main: pex(1784591),
    g1: pex(1784591, 800, 600),
    g2: unsplash('1506905925346-21bda4d32df4', 800, 600),
    g3: pex(1365425, 800, 600),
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
