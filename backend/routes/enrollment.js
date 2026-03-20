import express from 'express';
import { auth, authorize } from '../middleware/auth.js';
import EnrollmentRequest from '../models/EnrollmentRequest.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';

const router = express.Router();

// Get all requests (Admin only)
router.get('/requests', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const requests = await EnrollmentRequest.find()
      .populate('student', 'name email')
      .populate('course', 'title category')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update request status (Admin only)
router.patch('/request/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const { status } = req.body; // 'accepted' or 'rejected'
    const request = await EnrollmentRequest.findById(req.params.id)
      .populate('student')
      .populate('course');

    if (!request) return res.status(404).json({ message: 'Request not found' });

    request.status = status;
    await request.save();

    if (status === 'accepted') {
      const student = await User.findById(request.student._id);
      if (!student.enrolledCourses.includes(request.course._id)) {
        student.enrolledCourses.push(request.course._id);
        await student.save();
      }
    }

    // Create notification for student
    const notification = new Notification({
      recipient: request.student._id,
      message: `Your enrollment request for "${request.course.title}" has been ${status}.`,
      type: status === 'accepted' ? 'success' : 'error'
    });
    await notification.save();

    res.json({ message: `Request ${status} successfully`, request });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all students for direct management (Admin only)
router.get('/students', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .populate('enrolledCourses', 'title category')
      .sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Directly enroll a student in a course (Admin only)
router.post('/students/:studentId/enroll/:courseId', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    
    if (!student.enrolledCourses.includes(req.params.courseId)) {
      student.enrolledCourses.push(req.params.courseId);
      await student.save();
    }
    
    // Auto-approve any pending requests
    await EnrollmentRequest.updateMany(
      { student: req.params.studentId, course: req.params.courseId },
      { $set: { status: 'accepted' } }
    );
    
    res.json({ message: 'Student enrolled successfully', enrolledCourses: student.enrolledCourses });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Directly unenroll a student from a course (Admin only)
router.delete('/students/:studentId/enroll/:courseId', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    
    student.enrolledCourses = student.enrolledCourses.filter(
      id => id.toString() !== req.params.courseId
    );
    await student.save();
    
    res.json({ message: 'Student unenrolled successfully', enrolledCourses: student.enrolledCourses });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
