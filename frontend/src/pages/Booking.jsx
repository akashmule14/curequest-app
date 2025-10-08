import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Booking = () => {
  const { id } = useParams(); // doctorId from URL
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to book an appointment.');
      navigate('/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:5004/appointments/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          doctorId: id,
          date,
          reason: `Booking by ${name}`
        })
      });

      const data = await res.json();
      if (res.ok) {
        alert('Appointment booked successfully!');
        setName('');
        setDate('');
        navigate('/dashboard');
      } else {
        alert(data.error || 'Booking failed.');
      }
    } catch (err) {
      alert('Server error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Book Appointment</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Your Name:</label><br />
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Preferred Date:</label><br />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="book-btn" disabled={loading}>
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
