const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./src/models/User');

dotenv.config();

const testLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for testing...');

    const email = 'michael@guide.com';
    const password = 'guide2026';

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      console.log('TEST FAILED: User not found in database.');
      process.exit(1);
    }

    const isMatch = await user.matchPassword(password);
    
    if (isMatch) {
      console.log('TEST PASSED: Credentials are correct in database.');
    } else {
      console.log('TEST FAILED: Password does not match.');
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

testLogin();
