const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Trip = require('./src/models/Trip');

dotenv.config();

const checkTrips = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const count = await Trip.countDocuments();
    console.log(`Total trips in database: ${count}`);
    if (count > 0) {
      const trips = await Trip.find().limit(3);
      console.log('First 3 trips:');
      console.log(JSON.stringify(trips, null, 2));
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkTrips();
