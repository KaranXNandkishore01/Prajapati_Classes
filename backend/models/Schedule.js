import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  className: { type: String, required: true },
  teacher: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model('Schedule', scheduleSchema);
