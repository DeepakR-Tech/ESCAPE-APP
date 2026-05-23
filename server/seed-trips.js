const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Trip = require('./src/models/Trip');

dotenv.config();

const seedTrips = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Find a guide
    const guide = await User.findOne({ role: 'GUIDE' });
    if (!guide) {
      console.log('No guide found. Please run seed.js first.');
      process.exit(1);
    }

    const trips = [
      {
        title: 'Santorini, Greece',
        description: 'Breathtaking views and sunset over the Aegean Sea. Experience the magic of the white-washed buildings and blue domes.',
        price: 45000,
        location: 'Greece',
        guide: guide._id,
        imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=600',
        places: [
          { name: 'Oia Sunset Point', description: 'Best spot for photos' },
          { name: 'Red Beach', description: 'Unique volcanic sand' }
        ]
      },
      {
        title: 'Bali, Indonesia',
        description: 'Explore the tropical paradise and vibrant culture. From lush rice terraces to beautiful beaches.',
        price: 32000,
        location: 'Indonesia',
        guide: guide._id,
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600',
        places: [
          { name: 'Ubud Monkey Forest', description: 'Sacred sanctuary' },
          { name: 'Tegalalang Rice Terrace', description: 'Stunning landscapes' }
        ]
      },
      {
        title: 'Swiss Alps',
        description: 'Snowy peaks and luxury ski resorts. The perfect destination for winter sports and cozy mountain retreats.',
        price: 68000,
        location: 'Switzerland',
        guide: guide._id,
        imageUrl: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=600',
        places: [
          { name: 'Matterhorn Peak', description: 'Iconic mountain view' },
          { name: 'Zermatt Village', description: 'Car-free alpine town' }
        ]
      }
    ];

    await Trip.deleteMany({}); // Clear existing trips
    await Trip.insertMany(trips);

    console.log('Trips seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedTrips();
