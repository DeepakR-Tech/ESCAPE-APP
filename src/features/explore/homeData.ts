
export const CATEGORIES = [
  { id: '1', title: 'Flights', emoji: '✈️', color: '#EEF4FF', iconColor: '#2970FF' },
  { id: '2', title: 'Hotels', emoji: '🏨', color: '#F0FDF4', iconColor: '#10B981' },
  { id: '3', title: 'Trains', emoji: '🚂', color: '#FDF2FA', iconColor: '#D62F7F' },
  { id: '4', title: 'Buses', emoji: '🚌', color: '#ECFDF5', iconColor: '#059669' },
  { id: '5', title: 'Cruises', emoji: '🚢', color: '#EFF6FF', iconColor: '#3B82F6' },
  { id: '6', title: 'Adventures', emoji: '🧗', color: '#FFF7ED', iconColor: '#F97316' },
  { id: '7', title: 'Luxury', emoji: '💎', color: '#FDF4FF', iconColor: '#A855F7' },
  { id: '8', title: 'Experiences', emoji: '🌟', color: '#FFFBEB', iconColor: '#F59E0B' },
];

export const FEATURED = [
  { 
    id: 'f1', 
    title: 'Santorini', 
    location: 'Oia, Cyclades',
    country: 'Greece', 
    price: 89000, 
    rating: 4.9, 
    tag: 'Trending', 
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
    desc: 'Breathtaking volcanic landscapes and iconic white-washed buildings overlooking the deep blue Aegean Sea. Experience world-famous sunsets in Oia.'
  },
  { 
    id: 'f2', 
    title: 'Maldives', 
    location: 'Baa Atoll',
    country: 'Maldives', 
    price: 145000, 
    rating: 5.0, 
    tag: 'Luxury', 
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800',
    desc: 'An archipelago of 1,200 islands where turquoise waters meet powdery white sands. Perfect for overwater bungalow living and world-class diving.'
  },
  { 
    id: 'f3', 
    title: 'Bali', 
    location: 'Ubud Highlands',
    country: 'Indonesia', 
    price: 55000, 
    rating: 4.8, 
    tag: 'Popular', 
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    desc: 'The Island of Gods offers a blend of spiritual heritage, lush rice terraces, and vibrant jungle life. A sanctuary for wellness and adventure.'
  },
  { 
    id: 'f4', 
    title: 'Cappadocia', 
    location: 'Goreme Valley',
    country: 'Turkey', 
    price: 72000, 
    rating: 4.9, 
    tag: 'Magical', 
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&q=80&w=800',
    desc: 'A surreal landscape of fairy chimneys and ancient cave dwellings. Witness hundreds of hot air balloons painting the sky at sunrise.'
  },
  { 
    id: 'f5', 
    title: 'Amalfi Coast', 
    location: 'Positano',
    country: 'Italy', 
    price: 98000, 
    rating: 4.8, 
    tag: 'Scenic', 
    image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&q=80&w=800',
    desc: 'Dramatic cliffs, lemon groves, and colorful villages clinging to the Italian coast. A masterclass in Mediterranean beauty and elegance.'
  },
];

export const TRENDING = [
  { id: 't1', title: 'Kyoto', location: 'Arashiyama', country: 'Japan', price: 95000, rating: 4.9, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600', desc: 'Step back in time through bamboo forests and ancient Zen temples. The cultural heart of Japan is a serene escape for the soul.' },
  { id: 't2', title: 'Paris', location: 'Champs-Élysées', country: 'France', price: 125000, rating: 4.9, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600', desc: 'The city of light, art, and romance. From the Eiffel Tower to hidden bakeries, every corner tells a story of elegance.' },
  { id: 't3', title: 'Dubai', location: 'Downtown Dubai', country: 'UAE', price: 55000, rating: 4.7, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=600', desc: 'A futuristic oasis where skyscrapers touch the clouds. Experience ultimate luxury shopping and desert adventures.' },
  { id: 't4', title: 'Banff', location: 'Lake Louise', country: 'Canada', price: 110000, rating: 4.8, image: 'https://images.unsplash.com/photo-1561134643-668f9057cce4?auto=format&fit=crop&q=80&w=600', desc: 'Turquoise glacial lakes surrounded by the majestic Canadian Rockies. A paradise for hikers and nature photographers.' },
  { id: 't5', title: 'Reykjavik', location: 'Golden Circle', country: 'Iceland', price: 135000, rating: 4.9, image: 'https://images.unsplash.com/photo-1474690870753-1b92efa1f2d8?auto=format&fit=crop&q=80&w=600', desc: 'A land of fire and ice. Discover massive waterfalls, active volcanoes, and the soothing waters of the Blue Lagoon.' },
  { id: 't6', title: 'Singapore', location: 'Marina Bay', country: 'Singapore', price: 68000, rating: 4.7, image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=600', desc: 'A garden city blending ultra-modern architecture with diverse culinary heritage. Home to the world-famous Supertree Grove.' },
];

export const LUXURY = [
  { id: 'l1', title: 'Northern Lights', location: 'Lapland, Finland', price: 180000, image: 'https://images.unsplash.com/photo-1531366930499-41f53c175722?auto=format&fit=crop&q=80&w=800', badge: 'Once in Lifetime', desc: 'Sleep in a glass igloo and witness the cosmic dance of the Aurora Borealis in the heart of the Arctic wilderness.' },
  { id: 'l2', title: 'Overwater Bungalow', location: 'Bora Bora', price: 250000, image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&q=80&w=800', badge: 'Ultra Luxury', desc: 'The ultimate romantic escape. Private decks, glass floors, and direct access to crystal clear lagoons.' },
  { id: 'l3', title: 'Swiss Alps Ski', location: 'Zermatt, Switzerland', price: 195000, image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=800', badge: 'Premium', desc: 'Elite ski-in/ski-out chalets with views of the Matterhorn. Michelin-star dining and world-class après-ski.' },
];

export const ROMANTIC = [
  { id: 'r1', title: 'Venice', location: 'Grand Canal', country: 'Italy', price: 105000, rating: 4.9, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=600', desc: 'Navigate the labyrinth of canals in a gondola and lose yourself in the historic charm of Italian architecture.' },
  { id: 'r2', title: 'Prague', location: 'Old Town Square', country: 'Czech Republic', price: 78000, rating: 4.8, image: 'https://images.unsplash.com/photo-1540804878773-3ca4f3db23b4?auto=format&fit=crop&q=80&w=600', desc: 'The city of a thousand spires. Gothic cathedrals and cobblestone streets create a fairytale atmosphere.' },
  { id: 'r3', title: 'Hallstatt', location: 'Lake Hallstatt', country: 'Austria', price: 88000, rating: 4.9, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600', desc: 'A picturesque lakeside village nestled against the Alps. Often cited as the most beautiful village in Europe.' },
  { id: 'r4', title: 'Barcelona', location: 'La Sagrada Familia', country: 'Spain', price: 92000, rating: 4.8, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&q=80&w=600', desc: 'A vibrant blend of Gaudí’s surreal architecture, city beaches, and incredible tapas culture.' },
];

export const ADVENTURES = [
  { id: 'a1', title: 'Hot Air Balloon', location: 'Goreme, Cappadocia', rating: 4.9, image: 'https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&q=80&w=600', desc: 'Soar above ancient rock formations and watch the sunrise over the magical valleys of central Turkey.' },
  { id: 'a2', title: 'Scuba Diving', location: 'Maafushi, Maldives', rating: 4.9, image: 'https://images.unsplash.com/photo-1544551763-47a184119879?auto=format&fit=crop&q=80&w=600', desc: 'Dive into the deep blue and swim alongside manta rays and whale sharks in the world’s most pristine reefs.' },
  { id: 'a3', title: 'Desert Safari', location: 'Dubai Sands', rating: 4.7, image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&q=80&w=600', desc: 'Thrill-seeking dune bashing followed by a traditional Arabian night under the stars in the desert.' },
  { id: 'a4', title: 'Volcano Hiking', location: 'Mount Batur, Bali', rating: 4.8, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=600', desc: 'Hike to the summit of an active volcano at dawn for a spectacular breakfast with a panoramic sunrise view.' },
  { id: 'a5', title: 'Jungle Safari', location: 'Khao Sok, Thailand', rating: 4.7, image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&q=80&w=600', desc: 'Explore one of the world’s oldest rainforests by canoe and encounter wild elephants in their natural habitat.' },
];

export const INFLUENCERS = [
  { id: 'i1', name: 'Aria Wanderlust', handle: '@ariawanders', trips: 48, followers: '2.1M', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&q=80&w=100', coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=400' },
  { id: 'i2', name: 'Marco Explorer', handle: '@marcoexplores', trips: 62, followers: '1.8M', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100', coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=400' },
  { id: 'i3', name: 'Luna Travels', handle: '@lunatravels', trips: 35, followers: '980K', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=400' },
];

export const TOP_RESORTS = [
  { id: 'res1', title: 'Anantara Veli', location: 'South Male Atoll, Maldives', rating: 5.0, price: 320000, image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&q=80&w=600', desc: 'An adults-only sanctuary featuring white sand beaches and luxury overwater villas.' },
  { id: 'res2', title: 'Six Senses Yao Noi', location: 'Phang Nga Bay, Thailand', rating: 4.9, price: 185000, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=600', desc: 'Sustainable luxury with private infinity pools and unmatched views of Thailand’s limestone karsts.' },
  { id: 'res3', title: 'Amangiri Resort', location: 'Canyon Point, Utah, USA', rating: 4.9, price: 275000, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600', desc: 'A minimalist masterpiece blended into the desert landscape of the Grand Staircase-Escalante.' },
  { id: 'res4', title: 'Soneva Fushi', location: 'Kunfunadhoo Island, Maldives', rating: 5.0, price: 390000, image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&q=80&w=600', desc: 'The original Robinson Crusoe hideaway. Barefoot luxury with private cinemas and observatories.' },
];

export const MOOD_CARDS = [
  { 
    id: 'm1', 
    mood: 'Adventurous', 
    title: 'Patagonia',
    location: 'Argentina',
    emoji: '🏔️', 
    color: '#FF6B35', 
    destination: 'Patagonia, Argentina', 
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=600',
    price: 125000,
    rating: 4.9,
    desc: 'The ultimate frontier for explorers. Experience jagged peaks, massive glaciers, and the raw beauty of the Andes mountains.'
  },
  { 
    id: 'm2', 
    mood: 'Romantic', 
    title: 'Santorini',
    location: 'Greece',
    emoji: '💕', 
    color: '#FF4C8B', 
    destination: 'Santorini, Greece', 
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=600',
    price: 95000,
    rating: 5.0,
    desc: 'Sun-drenched islands and world-famous sunsets. The perfect setting for a honeymoon or a romantic getaway.'
  },
  { 
    id: 'm3', 
    mood: 'Relaxed', 
    title: 'Bora Bora',
    location: 'French Polynesia',
    emoji: '🌴', 
    color: '#00C9A7', 
    destination: 'Bora Bora, Polynesia', 
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&q=80&w=600',
    price: 210000,
    rating: 4.9,
    desc: 'Escape to a tropical paradise where life moves at the pace of the tides. Crystal clear lagoons and overwater luxury await.'
  },
  { 
    id: 'm4', 
    mood: 'Cultural', 
    title: 'Kyoto',
    location: 'Japan',
    emoji: '🏛️', 
    color: '#8B5CF6', 
    destination: 'Kyoto, Japan', 
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600',
    price: 88000,
    rating: 4.8,
    desc: 'Immerse yourself in ancient traditions, from tea ceremonies to Zen gardens. The cultural soul of Japan is a timeless experience.'
  },
];
