const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    await Doctor.insertMany([
      { name: 'Dr. Asha Mehta', specialty: 'cardiology', location: 'pune' },
      { name: 'Dr. Rajiv Nair', specialty: 'dermatology', location: 'mumbai' },
      { name: 'Dr. Sneha Patil', specialty: 'neurology', location: 'pune' },
      { name: 'Dr. Karan Desai', specialty: 'cardiology', location: 'mumbai' }
    ]);

    console.log('Doctors seeded');
    mongoose.disconnect();
  })
  .catch(err => console.error('MongoDB error:', err));
