const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const authMiddleware = require('../middleware/auth');

router.post('/book', authMiddleware, async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;
    const userId = req.user.userId;

    const appointment = new Appointment({ userId, doctorId, date, reason });
    await appointment.save();

    res.status(201).json({ message: 'Appointment booked', appointment });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const userId = req.user.userId;

    const appointment = await Appointment.findOne({ _id: appointmentId, userId });

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found or unauthorized' });
    }

    await Appointment.deleteOne({ _id: appointmentId });
    res.json({ message: 'Appointment cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
