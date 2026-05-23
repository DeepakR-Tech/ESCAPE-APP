const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

dotenv.config();

const testCreate = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const phoneNumber = '9876543210';
    console.log(`Testing creation for ${phoneNumber}...`);
    
    const user = await User.create({
      name: `Traveler ${phoneNumber.slice(-4)}`,
      email: `user_${phoneNumber}@escape-travel.com`,
      phoneNumber,
      role: 'USER',
      isApproved: true
    });
    
    console.log('User created successfully:', user._id);
    process.exit();
  } catch (err) {
    console.error('ERROR TYPE:', err.name);
    console.error('ERROR MESSAGE:', err.message);
    if (err.errors) {
      Object.keys(err.errors).forEach(key => {
        console.error(`- Field ${key}: ${err.errors[key].message}`);
      });
    }
    process.exit(1);
  }
};

testCreate();
