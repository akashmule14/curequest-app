const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');

router.get('/', async (req, res) => {
  try {
    const { specialty, location, availability } = req.query;
    const query = {};
    if (specialty) query.specialty = specialty;
    if (location) query.location = location;
    if (availability) query.availability = availability;

    const doctors = await Doctor.find(query);
    res.json({ status: 'success', data: { doctors } });
  } catch (err) {
    res.status(500).json({ error: 'Doctor search failed' });
  }
});

module.exports = router;
