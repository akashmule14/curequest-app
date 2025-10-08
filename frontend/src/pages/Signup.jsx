import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import doctorBg from '../assets/doctor-bg.webp'; // ✅ Adjust path based on your folder structure

const Signup = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient'
  });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const { name, email, password, role } = form;
    try {
      const res = await fetch('http://localhost:5004/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await res.json();
      if (res.ok) {
        alert('Signup successful!');
        navigate('/login');
      } else {
        alert(data.error || 'Signup failed');
      }
    } catch (err) {
      alert('Server error. Please try again later.');
    }
  };

  return (
    <div className="page-wrapper">
      <div
  className="page-bg"
  style={{
    backgroundImage: `url(${doctorBg})`,
    backgroundSize: '100%',
    backgroundPosition: 'center top',
    backgroundRepeat: 'no-repeat',
    opacity: 0.35,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
    pointerEvents: 'none' // ✅ Add this line
  }}
></div>



      <div className="page-content" style={{ position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div className="card">
            <h2>Signup</h2>
            <form onSubmit={handleSignup}>
              <div>
                <label>Name:</label><br />
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label>Email:</label><br />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label>Password:</label><br />
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
              <div>
                <label>Role:</label><br />
                <select
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                >
                  <option value="patient">Patient</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <button type="submit" className="book-btn">Signup</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
