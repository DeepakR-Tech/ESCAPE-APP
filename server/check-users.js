const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

dotenv.config();

const checkUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const users = await User.find();
    console.log('Current Users:');
    users.forEach(u => console.log(`- ${u.name} | ${u.email} | ${u.phoneNumber} | ${u.role}`));
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkUsers();
