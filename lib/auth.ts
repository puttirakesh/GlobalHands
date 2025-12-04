// lib/auth.ts
import { cookies } from 'next/headers';
import { verify } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'globalhands-super-secret-key-2025-change-later';

export async function getUser() {
  const token = (await cookies()).get('token')?.value;
  if (!token) return null;

  try {
    const payload = verify(token, JWT_SECRET) as any;
    return payload; // contains userId, name, email
  } catch (error) {
    return null;
  }
}