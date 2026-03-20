import mongoose from 'mongoose';

const enrollmentRequestSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  requestDate: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('EnrollmentRequest', enrollmentRequestSchema);
