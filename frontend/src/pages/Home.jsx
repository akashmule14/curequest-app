import React, { useEffect, useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import SearchBar from '../components/SearchBar';
import { useNavigate } from 'react-router-dom';
import '../styles/main.css';

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  const fetchDoctors = async (filters = {}) => {
    try {
      const { specialty, location, availability } = filters;
      const res = await fetch(`http://localhost:5004/doctors?specialty=${specialty}&location=${location}&availability=${availability}`);
      const data = await res.json();

      if (res.ok && data.data?.doctors) {
        setDoctors(data.data.doctors);
      } else {
        setDoctors([]);
        console.error('Doctor fetch failed:', data.error || 'Unknown error');
      }
    } catch (err) {
      console.error('Fetch error:', err.message);
      setDoctors([]);
    }
  };

  useEffect(() => {
    // ✅ Dummy doctors for preview
    setDoctors([
      {
        _id: '1',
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
        _id: '2',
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
        _id: '3',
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
        _id: '4',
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
        _id: '5',
        name: 'Dr. Kunal Shah',
        specialty: 'Pediatrics',
        rating: 4.5,
        reviews: 95,
        experience: 6,
        hospital: 'Lilavati Hospital',
        availability: 'Wed-Sat',
        location: 'Mumbai'
      }
    ]);
  }, []);

  return (
    <div className="home-wrapper">
      <div className="home-content">
        <h1>Find a Doctor</h1>
        <button onClick={() => navigate('/login')} className="book-btn">Login</button>
        <SearchBar onSearch={fetchDoctors} />
        {doctors.length > 0 ? (
          doctors.map(doc => <DoctorCard key={doc._id} doctor={doc} />)
        ) : (
          <p>No doctors found.</p>
        )}
      </div>
      <div className="home-image" />
    </div>
  );
};

export default Home;
