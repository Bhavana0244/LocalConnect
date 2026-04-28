import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    phone: { type: String, unique: true, sparse: true },
    password: { type: String, required: true },
    name: { type: String },
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
