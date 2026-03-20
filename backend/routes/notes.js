import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Note from '../models/Note.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/notes/';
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
    if (file.mimetype === 'application/pdf') {
       cb(null, true);
    } else {
       cb(new Error('Only PDFs are allowed'), false);
    }
  }
});

// Get all notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().populate('uploadedBy', 'name');
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Upload note (Headmaster only)
router.post('/upload', auth, authorize('headmaster', 'admin'), upload.single('note'), async (req, res) => {
  try {
    const { title, subject } = req.body;
    const note = new Note({
      title,
      subject,
      fileName: req.file.originalname,
      filePath: req.file.path,
      uploadedBy: req.user.id
    });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete Note (Headmaster only)
router.delete('/:id', auth, authorize('headmaster', 'admin'), async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    
    // Delete file from filesystem
    if (note.filePath && fs.existsSync(note.filePath)) {
       fs.unlinkSync(note.filePath);
    }
    
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Note deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
