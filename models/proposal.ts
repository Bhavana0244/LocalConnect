import mongoose from 'mongoose';

const ProposalSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'JobPost', required: true },
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'FreelancerProfile', required: true },
    cover: { type: String },
    price: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.models.Proposal || mongoose.model('Proposal', ProposalSchema);
