import express from 'express';
import Schedule from '../models/Schedule.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all schedules
router.get('/', async (req, res) => {
  try {
    const schedules = await Schedule.find().sort({ date: 1, time: 1 });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create schedule (Headmaster only)
router.post('/', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const { className, teacher, date, time, description } = req.body;
    const schedule = new Schedule({ className, teacher, date, time, description });
    await schedule.save();
    res.status(201).json(schedule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update schedule (Headmaster only)
router.put('/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const { className, teacher, date, time, description } = req.body;
    const updatedSchedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      { className, teacher, date, time, description },
      { new: true, runValidators: true }
    );
    if (!updatedSchedule) return res.status(404).json({ message: 'Schedule not found' });
    res.json(updatedSchedule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete schedule (Headmaster only)
router.delete('/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Schedule deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
