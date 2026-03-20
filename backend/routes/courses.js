import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Course from '../models/Course.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/courses/';
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
       cb(null, true);
    } else {
       cb(new Error('Only images are allowed'), false);
    }
  }
});

// Get all courses (Public)
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a course (Headmaster)
router.post('/', auth, authorize('headmaster', 'admin'), upload.single('image'), async (req, res) => {
  try {
    const courseData = { ...req.body };
    if (req.file) {
       courseData.image = '/' + req.file.path.replace(/\\/g, '/');
    }
    const course = new Course(courseData);
    const newCourse = await course.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a course (Headmaster)
router.put('/:id', auth, authorize('headmaster', 'admin'), upload.single('image'), async (req, res) => {
  try {
    const courseData = { ...req.body };
    if (req.file) {
       courseData.image = '/' + req.file.path.replace(/\\/g, '/');
    }
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, courseData, { new: true });
    res.json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a course (Headmaster)
router.delete('/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    
    // Delete image from filesystem
    if (course.image && course.image.startsWith('/uploads')) {
        const filePath = path.join(process.cwd(), course.image);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }
    
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
