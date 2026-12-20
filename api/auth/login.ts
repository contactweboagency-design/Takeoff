import { checkPassword, normalizeEmail, signToken } from '../_lib/auth.js';
import { getDb } from '../_lib/db.js';
import { body, handler } from '../_lib/http.js';

export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const b = body(req);
  const email = normalizeEmail(b.email);
  const password = typeof b.password === 'string' ? b.password : '';
  const user = email ? await getDb().findUser(email) : null;
  if (!user || !(await checkPassword(password, user.password_hash))) {
    return res.status(401).json({ error: 'E-mail ou mot de passe incorrect.' });
  }
  return res.status(200).json({ token: await signToken(user.id, user.email), email: user.email });
});
