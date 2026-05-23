const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

dotenv.config();

const users = [
  {
    name: 'Traveler Joe',
    email: 'traveler@escape.com',
    password: 'escape2026',
    role: 'USER',
    isApproved: true,
  },
  {
    name: 'Guide Michael',
    email: 'guide@escape.com',
    password: 'escape2026',
    role: 'GUIDE',
    isApproved: false,
  },
  {
    name: 'System Admin',
    email: 'system@admin.com',
    password: 'escape2026',
    role: 'ADMIN',
    isApproved: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing users
    await User.deleteMany({ email: { $in: ['traveler@escape.com', 'michael@guide.com', 'system@admin.com'] } });

    // Create demo users
    for (const user of users) {
      await User.create(user);
      console.log(`Created ${user.role}: ${user.email}`);
    }

    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
