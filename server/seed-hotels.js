const mongoose = require('mongoose');
require('dotenv').config();

const Hotel = require('./src/models/Hotel');

const hotels = [
  {
    name: 'The Taj Mahal Palace',
    location: 'Apollo Bunder, Colaba',
    city: 'Mumbai',
    country: 'India',
    description: 'An iconic luxury hotel overlooking the Arabian Sea and the Gateway of India. Experience world-class hospitality with heritage architecture and modern amenities.',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&q=80&w=800',
    ],
    pricePerNight: 28000,
    rating: 4.9,
    reviewCount: 3450,
    starCategory: 5,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Concierge', 'Sea View'],
    roomTypes: [
      { type: 'Deluxe Room', price: 28000, maxGuests: 2 },
      { type: 'Heritage Suite', price: 55000, maxGuests: 3 },
      { type: 'Presidential Suite', price: 120000, maxGuests: 4 },
    ],
  },
  {
    name: 'ITC Grand Chola',
    location: 'Mount Road, Anna Salai',
    city: 'Chennai',
    country: 'India',
    description: 'A magnificent palace-style luxury hotel inspired by the grandeur of the Chola dynasty. Features award-winning restaurants and a stunning rooftop pool.',
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800',
    ],
    pricePerNight: 18500,
    rating: 4.8,
    reviewCount: 2100,
    starCategory: 5,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Multiple Restaurants', 'Bar', 'Gym', 'Valet Parking'],
    roomTypes: [
      { type: 'Executive Room', price: 18500, maxGuests: 2 },
      { type: 'Club Suite', price: 38000, maxGuests: 3 },
    ],
  },
  {
    name: 'The Leela Palace',
    location: 'Chanakyapuri',
    city: 'Delhi',
    country: 'India',
    description: 'A palatial urban retreat in the heart of New Delhi\'s diplomatic enclave. Blending classical Indian architecture with contemporary luxury.',
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800',
    ],
    pricePerNight: 22000,
    rating: 4.8,
    reviewCount: 1890,
    starCategory: 5,
    amenities: ['Free WiFi', 'Outdoor Pool', 'Spa', 'Fine Dining', 'Butler Service', 'Airport Transfer'],
    roomTypes: [
      { type: 'Superior Room', price: 22000, maxGuests: 2 },
      { type: 'Royal Club Suite', price: 48000, maxGuests: 4 },
    ],
  },
  {
    name: 'Wildflower Hall',
    location: 'Chharabra, Shimla Hills',
    city: 'Shimla',
    country: 'India',
    description: 'A former manor of Lord Kitchener perched in the heart of the Himalayan forests. Features panoramic mountain views and outdoor adventure activities.',
    imageUrl: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800',
    images: [],
    pricePerNight: 32000,
    rating: 4.9,
    reviewCount: 980,
    starCategory: 5,
    amenities: ['Free WiFi', 'Indoor Pool', 'Spa', 'Trekking', 'Restaurant', 'Fireplace Rooms', 'Mountain View'],
    roomTypes: [
      { type: 'Himalayan Room', price: 32000, maxGuests: 2 },
      { type: 'Forest Suite', price: 58000, maxGuests: 3 },
    ],
  },
  {
    name: 'Radisson Blu',
    location: 'Airport Road, Yeshwantpur',
    city: 'Bangalore',
    country: 'India',
    description: 'A modern business hotel with sleek interiors and world-class facilities, perfectly located for both business and leisure travelers.',
    imageUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800',
    images: [],
    pricePerNight: 9500,
    rating: 4.4,
    reviewCount: 3200,
    starCategory: 4,
    amenities: ['Free WiFi', 'Pool', 'Gym', 'Restaurant', 'Business Center', 'Parking'],
    roomTypes: [
      { type: 'Standard Room', price: 9500, maxGuests: 2 },
      { type: 'Business Suite', price: 18000, maxGuests: 2 },
    ],
  },
  {
    name: 'Vivanta Goa Panaji',
    location: 'Panaji, North Goa',
    city: 'Goa',
    country: 'India',
    description: 'A stunning beachside resort with vibrant Goan charm. Enjoy direct beach access, water sports, and a lively pool deck with ocean views.',
    imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800',
    images: [],
    pricePerNight: 14000,
    rating: 4.6,
    reviewCount: 2600,
    starCategory: 5,
    amenities: ['Free WiFi', 'Beach Access', 'Pool', 'Spa', 'Water Sports', 'Restaurant', 'Bar'],
    roomTypes: [
      { type: 'Sea View Room', price: 14000, maxGuests: 2 },
      { type: 'Beach Villa', price: 32000, maxGuests: 4 },
    ],
  },
];

const seedHotels = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    await Hotel.deleteMany({});
    console.log('Cleared existing hotels');

    const created = await Hotel.insertMany(hotels);
    console.log(`✅ Seeded ${created.length} hotels successfully!`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding hotels:', err.message);
    process.exit(1);
  }
};

seedHotels();
