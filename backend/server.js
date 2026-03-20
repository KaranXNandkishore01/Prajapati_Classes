import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
import EnrollmentRequest from './models/EnrollmentRequest.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
import authRoutes from './routes/auth.js';
import scheduleRoutes from './routes/schedules.js';
import noteRoutes from './routes/notes.js';
import feedbackRoutes from './routes/feedback.js';
import courseRoutes from './routes/courses.js';
import timetableRoutes from './routes/timetable.js';
import enrollmentRoutes from './routes/enrollment.js';

import User from './models/User.js';
import Schedule from './models/Schedule.js';
import Feedback from './models/Feedback.js';

app.use('/api/auth', authRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/enrollment', enrollmentRoutes);

// Routes Placeholder
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// DB Status Route
app.get('/api/db-status', (req, res) => {
  const status = mongoose.connection.readyState;
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  res.json({ state: states[status], ready: status === 1 });
});



// Real Stats Endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const classesToday = await Schedule.countDocuments({
      date: {
        $gte: new Date().setHours(0, 0, 0, 0),
        $lte: new Date().setHours(23, 59, 59, 999)
      }
    });
    const pendingFeedbacks = await Feedback.countDocuments();
    const pendingEnrollments = await EnrollmentRequest.countDocuments({ status: 'pending' });
    
    res.json({
      totalStudents,
      classesToday,
      pendingFeedbacks,
      pendingEnrollments
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000 // 5 seconds timeout
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
