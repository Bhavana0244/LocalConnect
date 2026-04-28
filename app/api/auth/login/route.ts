import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '../../../../models/user';
import Role from '../../../../models/role';
import { signJwt } from '../../../../lib/auth';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });

  const user = await User.findOne({ email }).populate('role').exec();
  if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

  const roleName = (user.role && (user.role as any).name) || 'CUSTOMER';
  const token = signJwt({ id: user._id, role: roleName });

  const res = NextResponse.json({ user: { id: user._id, email: user.email, name: user.name } });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7, secure: process.env.NODE_ENV === 'production' });
  return res;
}
