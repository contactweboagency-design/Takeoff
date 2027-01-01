import bcrypt from 'bcryptjs';
import { jwtVerify, SignJWT } from 'jose';

function secret(): Uint8Array {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 16) throw new Error('JWT_SECRET manquant (au moins 16 caractères).');
  return new TextEncoder().encode(s);
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 10);
export const checkPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export async function signToken(userId: string, email: string): Promise<string> {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime('365d')
    .sign(secret());
}

export async function verifyToken(header: string | undefined): Promise<{ userId: string; email: string } | null> {
  if (!header?.startsWith('Bearer ')) return null;
  try {
    const { payload } = await jwtVerify(header.slice(7), secret());
    if (!payload.sub) return null;
    return { userId: payload.sub, email: String(payload.email ?? '') };
  } catch {
    return null;
  }
}

/**
 * Clé du widget iPhone : lecture de la série seulement. Signée avec un secret dérivé, elle ne peut
 * donc pas servir de session, et une session ne peut pas servir de clé. Elle n'expire pas.
 */
const widgetSecret = () => new TextEncoder().encode(`${new TextDecoder().decode(secret())}:widget`);

export async function signWidgetKey(userId: string): Promise<string> {
  return new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setSubject(userId).sign(widgetSecret());
}

export async function verifyWidgetKey(header: string | undefined): Promise<string | null> {
  if (!header?.startsWith('Bearer ')) return null;
  try {
    return (await jwtVerify(header.slice(7), widgetSecret())).payload.sub ?? null;
  } catch {
    return null;
  }
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const e = raw.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 200 ? e : null;
}
