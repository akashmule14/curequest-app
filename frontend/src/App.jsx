import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Booking from './pages/Booking';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';


function App() {
  return (
    <Router>
      <nav style={{
  padding: '15px',
  background: '#cce6ff',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '30px',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
}}>
  <h2 style={{ margin: 0, fontWeight: 'bold', color: '#0d47a1' }}>CureQuest</h2>
  <Link to="/" style={{ textDecoration: 'none', color: '#1a3c6e', fontWeight: 'bold' }}>Home</Link>
  <Link to="/signup" style={{ textDecoration: 'none', color: '#1a3c6e', fontWeight: 'bold' }}>Signup</Link>
  <Link to="/login" style={{ textDecoration: 'none', color: '#1a3c6e', fontWeight: 'bold' }}>Login</Link>
  <Link to="/dashboard" style={{ textDecoration: 'none', color: '#1a3c6e', fontWeight: 'bold' }}>Dashboard</Link>
</nav>
<div className="tagline">One click closer to better care 🩺</div>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/book/:id" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
