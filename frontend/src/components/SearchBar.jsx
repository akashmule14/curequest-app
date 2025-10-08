import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [availability, setAvailability] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, specialty, availability });
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={e => setLocation(e.target.value)}
      />
      <input
        type="text"
        placeholder="Specialty"
        value={specialty}
        onChange={e => setSpecialty(e.target.value)}
      />
      <input
        type="text"
        placeholder="Availability"
        value={availability}
        onChange={e => setAvailability(e.target.value)}
      />
      <button type="submit" className="book-btn">Search</button>
    </form>
  );
};

export default SearchBar;
