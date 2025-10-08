import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Decode token to get role (simple version)
    const payload = JSON.parse(atob(token.split('.')[1]));
    setRole(payload.role);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome to Your Dashboard</h2>
        <p>You are logged in as <strong>{role}</strong>.</p>

        {role === 'admin' && (
          <div>
            <h3>Admin Tools</h3>
            <ul>
              <li>Add or edit doctors</li>
              <li>View all appointments</li>
              <li>Manage users</li>
            </ul>
          </div>
        )}

        {role === 'patient' && (
          <div>
            <h3>Your Options</h3>
            <ul>
              <li>View booked appointments</li>
              <li>Search for doctors</li>
              <li>Update profile</li>
            </ul>
          </div>
        )}

        <button onClick={handleLogout} className="profile-btn">Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
