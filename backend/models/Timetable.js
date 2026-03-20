import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
  day: { type: String, required: true }, // Monday, Tuesday, etc.
  time: { type: String, required: true }, // e.g., 10:00 AM - 11:30 AM
  subject: { type: String, required: true },
  batch: { type: String, required: true }, // e.g., 12th PCM, 10th ICSE
  teacher: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Timetable', timetableSchema);
