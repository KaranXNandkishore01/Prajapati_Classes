import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  name: { type: String, required: false },
  email: { type: String, required: false },
  isGuest: { type: Boolean, default: false },
  subject: { type: String, required: true },
  content: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);
