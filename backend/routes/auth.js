import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase();
    console.log(`Login attempt for email: ${normalizedEmail}`);
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      console.log('User not found');
      return res.status(401).json({ message: 'User not found' });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('Password mismatch');
      return res.status(401).json({ message: 'Password mismatch' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1d' }
    );

    console.log('Login successful');
    const populatedUser = await User.findById(user._id).populate('enrolledCourses');
    res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email, enrolledCourses: populatedUser.enrolledCourses } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedEmail = email.toLowerCase();
    console.log(`Registration attempt for email: ${normalizedEmail}`);
    const user = new User({ name, email: normalizedEmail, password, role });
    await user.save();
    console.log('User registered successfully');
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

import EnrollmentRequest from '../models/EnrollmentRequest.js';
import Notification from '../models/Notification.js';

router.post('/enroll/:courseId', async (req, res) => {
  try {
    const { userId } = req.body;
    
    // Check if already enrolled
    const user = await User.findById(userId);
    if (user.enrolledCourses.includes(req.params.courseId)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Check if request already exists
    const existingRequest = await EnrollmentRequest.findOne({ 
      student: userId, 
      course: req.params.courseId,
      status: 'pending'
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'Enrollment request already pending' });
    }

    const enrollmentRequest = new EnrollmentRequest({
      student: userId,
      course: req.params.courseId
    });

    await enrollmentRequest.save();
    res.json({ message: 'Enrollment request sent successfully', status: 'pending' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get enrollment status for all courses for a student
router.get('/enrollment-status/:userId', async (req, res) => {
  try {
    const requests = await EnrollmentRequest.find({ student: req.params.userId });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get notifications for a user
router.get('/notifications/:userId', async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.params.userId })
      .sort({ date: -1 })
      .limit(20);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark notification as read
router.patch('/notification/read/:id', async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: 'Notification marked as read' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
