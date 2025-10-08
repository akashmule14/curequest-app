const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Doctor = require('../models/Doctor');

dotenv.config();

const doctors = [
  {
    name: 'Dr. Akash Mehta',
    specialty: 'Cardiology',
    rating: 4.8,
    reviews: 120,
    experience: 10,
    hospital: 'Pune Heart Center',
    availability: 'Mon-Fri',
    location: 'Pune'
  },
  {
    name: 'Dr. Sneha Kulkarni',
    specialty: 'Dental',
    rating: 4.6,
    reviews: 85,
    experience: 7,
    hospital: 'Smile Dental Studio',
    availability: 'Tue-Sat',
    location: 'Pune'
  },
  {
    name: 'Dr. Rajesh Patil',
    specialty: 'Cardiology',
    rating: 4.9,
    reviews: 140,
    experience: 12,
    hospital: 'Ruby Hall Clinic',
    availability: 'Mon-Wed',
    location: 'Pune'
  },
  {
    name: 'Dr. Neha Deshmukh',
    specialty: 'Dental',
    rating: 4.7,
    reviews: 110,
    experience: 9,
    hospital: 'Mumbai Dental Care',
    availability: 'Mon-Fri',
    location: 'Mumbai'
  },
  {
    name: 'Dr. Kunal Shah',
    specialty: 'Pediatrics',
    rating: 4.5,
    reviews: 95,
    experience: 6,
    hospital: 'Lilavati Hospital',
    availability: 'Wed-Sat',
    location: 'Mumbai'
  },
  {
    name: 'Dr. Priya Verma',
    specialty: 'Neurology',
    rating: 4.8,
    reviews: 130,
    experience: 11,
    hospital: 'Max Super Specialty',
    availability: 'Mon-Fri',
    location: 'Delhi'
  },
  {
    name: 'Dr. Anil Gupta',
    specialty: 'Orthopedics',
    rating: 4.6,
    reviews: 100,
    experience: 8,
    hospital: 'Apollo Hospital',
    availability: 'Tue-Thu',
    location: 'Delhi'
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Doctor.deleteMany({});
    await Doctor.insertMany(doctors);
    console.log('✅ Doctors seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('❌ Seeding error:', err);
  });
