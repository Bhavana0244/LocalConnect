import { NextResponse } from 'next/server';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import Otp from '../../../../models/otp';

export async function POST(req: Request) {
  const { contact, type = 'email' } = await req.json();
  if (!contact) return NextResponse.json({ error: 'Contact required' }, { status: 400 });

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const codeHash = await bcrypt.hash(code, 10);

  const expiresAt = new Date(Date.now() + 1000 * 60 * 10); // 10 minutes
  await Otp.create({ contact, codeHash, type, expiresAt });

  // TODO: integrate with email/SMS providers. For now we log the OTP for dev.
  console.log(`OTP for ${contact}: ${code}`);

  return NextResponse.json({ success: true });
}
