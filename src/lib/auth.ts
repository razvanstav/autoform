import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { OperatorSession } from './types';

const SECRET_KEY = process.env.JWT_SECRET || 'ghiseul-aur-peretu-fallback-secret-2026';
const key = new TextEncoder().encode(SECRET_KEY);

export const COOKIE_NAME = 'ghiseu_aur_session';

export async function createSessionToken(payload: OperatorSession): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('12h')
    .sign(key);
}

export async function verifySessionToken(token: string): Promise<OperatorSession | null> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ['HS256'],
    });
    return payload as unknown as OperatorSession;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<OperatorSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifySessionToken(token);
}

export function validateOperatorCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.OPERATOR_USERNAME || 'admin';
  const expectedPass = process.env.OPERATOR_PASSWORD || 'GhiseuAUR!2026#Peretu';

  return username.trim() === expectedUser && password === expectedPass;
}
