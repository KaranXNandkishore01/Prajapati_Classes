import express from 'express';
import Feedback from '../models/Feedback.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all feedback (Headmaster only)
router.get('/', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate('student', 'name email').sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit feedback (Student only)
router.post('/', auth, authorize('student'), async (req, res) => {
  try {
    const { subject, content } = req.body;
    const feedback = new Feedback({
      student: req.user.id,
      subject,
      content
    });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Submit public contact inquiry (Guest)
router.post('/public', async (req, res) => {
  try {
    const { name, email, subject, content } = req.body;
    const feedback = new Feedback({
      name,
      email,
      isGuest: true,
      subject,
      content
    });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete feedback (Headmaster only)
router.delete('/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ message: 'Feedback not found' });
    
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: 'Feedback removed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
