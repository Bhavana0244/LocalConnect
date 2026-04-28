import { NextRequest } from 'next/server';
import { verifyJwt } from './auth';

export function getCurrentUserFromRequest(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value || req.headers.get('authorization')?.split(' ')[1];
    if (!token) return null;
    const data = verifyJwt(token as string) as any;
    return data;
  } catch (e) {
    return null;
  }
}
