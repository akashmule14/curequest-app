import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Profile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
  fetch(`http://localhost:5004/doctors/${id}`)
    .then(res => {
      if (!res.ok) throw new Error('Failed to fetch doctor');
      return res.json();
    })
    .then(data => {
      console.log('Doctor data:', data);
      setDoctor(data);
    })
    .catch(err => {
      console.error('Error fetching doctor:', err);
    });
}, [id]);


  if (!doctor) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>{doctor.name}</h2>
        <p><strong>Specialty:</strong> {doctor.specialty}</p>
        <p><strong>Rating:</strong> ⭐ {doctor.rating}</p>
        <p><strong>Reviews:</strong> {doctor.reviews}</p>
        <p><strong>Experience:</strong> {doctor.experience} years</p>
        <p><strong>Hospital:</strong> {doctor.hospital}</p>
        <p><strong>Availability:</strong> {doctor.availability}</p>
        <p><strong>Location:</strong> {doctor.location}</p>
      </div>
    </div>
  );
};

export default Profile;
