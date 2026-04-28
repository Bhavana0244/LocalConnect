import mongoose from 'mongoose';

const OtpSchema = new mongoose.Schema(
  {
    contact: { type: String, required: true },
    codeHash: { type: String, required: true },
    type: { type: String, enum: ['email', 'phone'], default: 'email' },
    expiresAt: { type: Date, required: true },
    used: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.models.Otp || mongoose.model('Otp', OtpSchema);
