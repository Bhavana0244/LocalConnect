import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import Otp from '../../../../models/otp';
import User from '../../../../models/user';
import Role from '../../../../models/role';
import FreelancerProfile from '../../../../models/freelancerProfile';
import { signJwt } from '../../../../lib/auth';

export async function POST(req: Request) {
  const { contact, code } = await req.json();
  if (!contact || !code) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

  const otp = await Otp.findOne({ contact, used: false, expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 }).exec();
  if (!otp) return NextResponse.json({ error: 'OTP not found or expired' }, { status: 404 });

  const ok = await bcrypt.compare(code, otp.codeHash);
  if (!ok) return NextResponse.json({ error: 'Invalid OTP' }, { status: 401 });

  otp.used = true;
  await otp.save();

  // find or create user by contact (we treat contact as email for now)
  let user = await User.findOne({ email: contact }).exec();
  if (!user) {
    const role = await Role.findOne({ name: 'CUSTOMER' }).exec();
    user = await User.create({ email: contact, password: '', name: '', role: role!._id });
    // create wallet / profile scaffolding as needed
  }

  // ensure freelancer profile exists if role is FREELANCER (not applicable here)
  // sign JWT
  const roleDoc = await Role.findById(user.role).exec();
  const token = signJwt({ id: user._id, role: roleDoc ? roleDoc.name : 'CUSTOMER' });

  const res = NextResponse.json({ user: { id: user._id, email: user.email } });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return res;
}
