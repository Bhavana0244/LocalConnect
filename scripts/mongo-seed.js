require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('MONGODB_URI not set. Exiting.');
  process.exit(1);
}

async function main() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  const roleSchema = new mongoose.Schema({ name: { type: String, unique: true } }, { timestamps: true });
  const Role = mongoose.models.Role || mongoose.model('Role', roleSchema);

  const userSchema = new mongoose.Schema(
    {
      email: { type: String, unique: true },
      phone: { type: String, sparse: true },
      password: String,
      name: String,
      role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' }
    },
    { timestamps: true }
  );
  const User = mongoose.models.User || mongoose.model('User', userSchema);

  const freelancerSchema = new mongoose.Schema(
    { user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true }, bio: String, hourlyRate: Number, fixedRate: Number },
    { timestamps: true }
  );
  const FreelancerProfile = mongoose.models.FreelancerProfile || mongoose.model('FreelancerProfile', freelancerSchema);

  const roles = ['ADMIN', 'CUSTOMER', 'FREELANCER'];
  for (const r of roles) {
    await Role.findOneAndUpdate({ name: r }, { name: r }, { upsert: true, setDefaultsOnInsert: true });
  }

  const customerEmail = 'jane.customer@example.com';
  const freelancerEmail = 'alex.freelancer@example.com';

  const hashed = await bcrypt.hash('password123', 10);

  let customer = await User.findOne({ email: customerEmail });
  if (!customer) {
    const role = await Role.findOne({ name: 'CUSTOMER' });
    customer = await User.create({ email: customerEmail, password: hashed, name: 'Jane Customer', role: role._id });
  }

  let freelancerUser = await User.findOne({ email: freelancerEmail });
  if (!freelancerUser) {
    const role = await Role.findOne({ name: 'FREELANCER' });
    freelancerUser = await User.create({ email: freelancerEmail, password: hashed, name: 'Alex Freelancer', role: role._id });
  }

  const existingProfile = await FreelancerProfile.findOne({ user: freelancerUser._id });
  if (!existingProfile) {
    await FreelancerProfile.create({ user: freelancerUser._id, bio: 'Experienced handyman', hourlyRate: 25, fixedRate: 100 });
  }

  console.log('MongoDB seed complete');
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
