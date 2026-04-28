import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '../../../../models/user';
import Role from '../../../../models/role';
import { signJwt } from '../../../../lib/auth';

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, name, role = 'CUSTOMER' } = body;

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  const existing = await User.findOne({ email }).exec();
  if (existing) return NextResponse.json({ error: 'Email already registered' }, { status: 409 });

  const roleDoc = await Role.findOne({ name: role }).exec();
  if (!roleDoc) return NextResponse.json({ error: 'Invalid role' }, { status: 400 });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed, name, role: roleDoc._id });

  const token = signJwt({ id: user._id, role: roleDoc.name });
  const res = NextResponse.json({ user: { id: user._id, email: user.email, name: user.name } }, { status: 201 });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7, secure: process.env.NODE_ENV === 'production' });
  return res;
}
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, name, role = 'CUSTOMER' } = body;

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);

  try {
    const roleRec = await prisma.role.findUnique({ where: { name: role } });
    if (!roleRec) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
    }

    const user = await prisma.user.create({
      data: {
        email,
        password: hashed,
        name,
        roleId: roleRec.id
      },
      select: { id: true, email: true, name: true }
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
