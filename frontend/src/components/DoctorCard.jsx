import React from 'react';
import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => (
  <div className="doctor-card">
    <div className="doctor-details">
      <h2>{doctor.name}</h2>
      <p><strong>Specialty:</strong> {doctor.specialty}</p>
      <p><strong>Rating:</strong> ⭐ {doctor.rating} ({doctor.reviews} reviews)</p>
      <p><strong>Experience:</strong> {doctor.experience} years</p>
      <p><strong>Hospital:</strong> {doctor.hospital}</p>
      <p><strong>Availability:</strong> {doctor.availability}</p>
    </div>
    <div className="doctor-actions">
      <Link to={`/book/${doctor._id}`}>
        <button className="book-btn">Book Appointment</button>
      </Link>
      <Link to={`/profile/${doctor._id}`}>
        <button className="profile-btn">View Profile</button>
      </Link>
    </div>
  </div>
);

export default DoctorCard;
