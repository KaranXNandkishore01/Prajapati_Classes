import express from 'express';
import Timetable from '../models/Timetable.js';

const router = express.Router();

// Get all timetable entries
router.get('/', async (req, res) => {
  try {
    const timetable = await Timetable.find();
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add timetable entry
router.post('/', async (req, res) => {
  const entry = new Timetable(req.body);
  try {
    const newEntry = await entry.save();
    res.status(201).json(newEntry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update timetable entry
router.put('/:id', async (req, res) => {
  try {
    const updatedEntry = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedEntry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete timetable entry
router.delete('/:id', async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: 'Timetable entry deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
