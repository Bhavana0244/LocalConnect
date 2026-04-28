import mongoose from 'mongoose';

const FreelancerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bio: { type: String },
    hourlyRate: { type: Number },
    fixedRate: { type: Number },
    radiusKm: { type: Number, default: 20 }
  },
  { timestamps: true }
);

export default mongoose.models.FreelancerProfile || mongoose.model('FreelancerProfile', FreelancerProfileSchema);
