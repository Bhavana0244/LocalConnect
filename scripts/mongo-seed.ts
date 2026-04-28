import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { connectMongoose } from '../lib/mongoose';
import Role from '../models/role';
import User from '../models/user';
import FreelancerProfile from '../models/freelancerProfile';

async function main() {
  await connectMongoose();

  const roles = ['ADMIN', 'CUSTOMER', 'FREELANCER'];
  for (const r of roles) {
    await Role.findOneAndUpdate({ name: r }, { name: r }, { upsert: true });
  }

  const customerEmail = 'jane.customer@example.com';
  const freelancerEmail = 'alex.freelancer@example.com';

  const hashed = await bcrypt.hash('password123', 10);

  let customer = await User.findOne({ email: customerEmail });
  if (!customer) {
    const role = await Role.findOne({ name: 'CUSTOMER' });
    customer = await User.create({ email: customerEmail, password: hashed, name: 'Jane Customer', role: role!._id });
  }

  let freelancerUser = await User.findOne({ email: freelancerEmail });
  if (!freelancerUser) {
    const role = await Role.findOne({ name: 'FREELANCER' });
    freelancerUser = await User.create({ email: freelancerEmail, password: hashed, name: 'Alex Freelancer', role: role!._id });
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
