import type { Destination } from '../types'

export const destinations: Destination[] = [
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    tagline: 'Sun, sand & Portuguese charm',
    description:
      'Goa is India\'s smallest state and a tropical paradise known for its golden beaches, vibrant nightlife, Portuguese heritage, and delicious seafood. From the bustling beaches of North Goa to the serene shores of South Goa, every corner offers a unique experience.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1555881400-74d7aca8cce9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590073242678-acb703a4d3b9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1585135497273-1f8f4a7c0a7e?w=800&h=600&fit=crop',
    ],
    bestTime: 'November to February',
    duration: '4-5 days',
    highlights: ['Baga & Calangute Beaches', 'Old Goa Churches', 'Dudhsagar Falls', 'Spice Plantations', 'Water Sports'],
    category: 'beach',
    rating: 4.7,
    reviewCount: 12450,
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    tagline: 'The Pink City of royalty',
    description:
      'Jaipur, the capital of Rajasthan, is a magnificent blend of ancient history and modern vibrancy. Known as the Pink City for its terracotta-colored buildings, Jaipur offers majestic forts, opulent palaces, bustling bazaars, and rich Rajasthani culture.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e3189784e2a2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609137144813-7d8f3e4405f1?w=800&h=600&fit=crop',
    ],
    bestTime: 'October to March',
    duration: '3-4 days',
    highlights: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort'],
    category: 'heritage',
    rating: 4.8,
    reviewCount: 18200,
  },
  {
    id: 'manali',
    name: 'Manali',
    state: 'Himachal Pradesh',
    tagline: 'Snow-capped peaks & adventure',
    description:
      'Nestled in the Kullu Valley of Himachal Pradesh, Manali is a breathtaking hill station surrounded by snow-capped mountains, pine forests, and the Beas River. It\'s a perfect blend of natural beauty, adventure sports, and spiritual retreats.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595815771612-94a0850c4a0b?w=800&h=600&fit=crop',
    ],
    bestTime: 'March to June, December to February',
    duration: '4-5 days',
    highlights: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Old Manali', 'River Rafting'],
    category: 'hill-station',
    rating: 4.6,
    reviewCount: 9800,
  },
  {
    id: 'kerala',
    name: 'Kerala Backwaters',
    state: 'Kerala',
    tagline: 'God\'s Own Country',
    description:
      'Kerala\'s backwaters are a network of lagoons, lakes, and canals parallel to the Arabian Sea coast. Experience houseboat cruises, lush green landscapes, Ayurvedic wellness, and the unique culture of South India in this tropical paradise.',
    image: 'https://images.unsplash.com/photo-1602216051446-724c6790bccd?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1593693397690-362cb689bc59?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop',
    ],
    bestTime: 'September to March',
    duration: '5-6 days',
    highlights: ['Alleppey Houseboats', 'Munnar Tea Gardens', 'Fort Kochi', 'Kumarakom Bird Sanctuary', 'Ayurveda Spas'],
    category: 'spiritual',
    rating: 4.9,
    reviewCount: 15600,
  },
  {
    id: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    tagline: 'Home of the Taj Mahal',
    description:
      'Agra needs no introduction — it is home to the iconic Taj Mahal, one of the Seven Wonders of the World. This Mughal city on the banks of the Yamuna River offers a rich tapestry of history, architecture, and culture.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e3189784e2a2?w=800&h=600&fit=crop',
    ],
    bestTime: 'October to March',
    duration: '2-3 days',
    highlights: ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh', 'Local Mughlai Cuisine'],
    category: 'heritage',
    rating: 4.9,
    reviewCount: 22100,
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    state: 'Uttarakhand',
    tagline: 'Yoga capital of the world',
    description:
      'Rishikesh, situated on the banks of the holy Ganges River at the foothills of the Himalayas, is the world\'s yoga capital. It offers spiritual retreats, white-water rafting, trekking, and the famous Ganga Aarti at Triveni Ghat.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&h=600&fit=crop',
    ],
    bestTime: 'February to May, September to November',
    duration: '3-4 days',
    highlights: ['Laxman Jhula', 'Ganga Aarti', 'White Water Rafting', 'Yoga Ashrams', 'Neelkanth Mahadev Temple'],
    category: 'spiritual',
    rating: 4.7,
    reviewCount: 8900,
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    state: 'West Bengal',
    tagline: 'Queen of the Hills',
    description:
      'Darjeeling is a picturesque hill station in West Bengal, famous for its tea plantations, the UNESCO World Heritage Darjeeling Himalayan Railway (Toy Train), and stunning views of Kanchenjunga, the world\'s third-highest peak.',
    image: 'https://images.unsplash.com/photo-1595815771612-94a0850c4a0b?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    bestTime: 'March to May, October to December',
    duration: '3-4 days',
    highlights: ['Tiger Hill Sunrise', 'Toy Train Ride', 'Tea Estate Tours', 'Batasia Loop', 'Japanese Peace Pagoda'],
    category: 'hill-station',
    rating: 4.5,
    reviewCount: 7200,
  },
  {
    id: 'andaman',
    name: 'Andaman Islands',
    state: 'Andaman & Nicobar',
    tagline: 'Tropical island paradise',
    description:
      'The Andaman and Nicobar Islands are a group of picturesque islands in the Bay of Bengal, offering pristine beaches, crystal-clear waters, coral reefs, and rich marine biodiversity. Perfect for scuba diving, snorkeling, and beach holidays.',
    image: 'https://images.unsplash.com/photo-1555881400-74d7aca8cce9?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1585135497273-1f8f4a7c0a7e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590073242678-acb703a4d3b9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop',
    ],
    bestTime: 'October to May',
    duration: '5-7 days',
    highlights: ['Radhanagar Beach', 'Cellular Jail', 'Scuba Diving at Havelock', 'Ross Island', 'Baratang Caves'],
    category: 'beach',
    rating: 4.8,
    reviewCount: 6500,
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    tagline: 'The spiritual heart of India',
    description:
      'Varanasi, one of the world\'s oldest living cities, sits on the banks of the sacred Ganges River. It is a profound spiritual destination where ancient rituals, ghats, temples, and the famous Ganga Aarti create an unforgettable experience.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0d6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    bestTime: 'October to March',
    duration: '2-3 days',
    highlights: ['Dashashwamedh Ghat Aarti', 'Boat Ride on Ganges', 'Kashi Vishwanath Temple', 'Sarnath', 'Banarasi Silk Shopping'],
    category: 'spiritual',
    rating: 4.6,
    reviewCount: 11300,
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    state: 'Ladakh',
    tagline: 'Land of high passes',
    description:
      'Ladakh is a high-altitude desert region in the Himalayas, known for its dramatic landscapes, Buddhist monasteries, crystal-clear lakes like Pangong and Tso Moriri, and unique Ladakhi culture. An adventure lover\'s ultimate destination.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&h=600&fit=crop',
    ],
    bestTime: 'May to September',
    duration: '7-8 days',
    highlights: ['Pangong Lake', 'Nubra Valley', 'Khardung La Pass', 'Thiksey Monastery', 'Magnetic Hill'],
    category: 'adventure',
    rating: 4.9,
    reviewCount: 9400,
  },
]

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id)
}

export function getDestinationsByCategory(category: Destination['category']): Destination[] {
  return destinations.filter((d) => d.category === category)
}
