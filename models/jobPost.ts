import mongoose from 'mongoose';

const JobPostSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number },
    category: { type: String },
    location: { type: String },
    deadline: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.models.JobPost || mongoose.model('JobPost', JobPostSchema);
