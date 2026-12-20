import { hashPassword, normalizeEmail, signToken } from '../_lib/auth.js';
import { getDb } from '../_lib/db.js';
import { body, handler } from '../_lib/http.js';

export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const b = body(req);
  const email = normalizeEmail(b.email);
  const password = typeof b.password === 'string' ? b.password : '';
  if (!email) return res.status(400).json({ error: 'Adresse e-mail invalide.' });
  if (password.length < 8) return res.status(400).json({ error: 'Le mot de passe doit faire au moins 8 caractères.' });
  const invite = process.env.SIGNUP_CODE;
  if (invite && b.inviteCode !== invite) return res.status(403).json({ error: "Code d'invitation incorrect." });

  const db = getDb();
  if (await db.findUser(email)) return res.status(409).json({ error: 'Un compte existe déjà avec cet e-mail.' });
  try {
    const user = await db.createUser(email, await hashPassword(password));
    return res.status(201).json({ token: await signToken(user.id, user.email), email: user.email });
  } catch (e) {
    if ((e as { code?: string }).code === '23505') return res.status(409).json({ error: 'Un compte existe déjà avec cet e-mail.' });
    throw e;
  }
});
