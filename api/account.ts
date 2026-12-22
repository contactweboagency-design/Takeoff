import { checkPassword, hashPassword, normalizeEmail, signToken, verifyToken } from './_lib/auth.js';
import { getDb } from './_lib/db.js';
import { body, handler } from './_lib/http.js';

/** Modifier l'e-mail, le mot de passe, ou supprimer le compte. Le mot de passe actuel est toujours demandé. */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  const db = getDb();
  const user = auth && (await db.findUserById(auth.userId));
  if (!user) return res.status(401).json({ error: 'Non connecté.' });

  const b = body(req);
  // 403 et pas 401 : la session est bonne, l'app ne doit pas déconnecter.
  if (typeof b.password !== 'string' || !(await checkPassword(b.password, user.password_hash))) {
    return res.status(403).json({ error: 'Mot de passe actuel incorrect.' });
  }

  if (b.action === 'email') {
    const email = normalizeEmail(b.email);
    if (!email) return res.status(400).json({ error: 'Adresse e-mail invalide.' });
    const taken = { error: 'Un compte existe déjà avec cet e-mail.' };
    const other = await db.findUser(email);
    if (other && other.id !== user.id) return res.status(409).json(taken);
    try {
      await db.updateEmail(user.id, email);
    } catch (e) {
      if ((e as { code?: string }).code === '23505') return res.status(409).json(taken);
      throw e;
    }
    return res.status(200).json({ token: await signToken(user.id, email), email });
  }

  if (b.action === 'password') {
    if (typeof b.newPassword !== 'string' || b.newPassword.length < 8) {
      return res.status(400).json({ error: 'Le mot de passe doit faire au moins 8 caractères.' });
    }
    await db.updatePassword(user.id, await hashPassword(b.newPassword));
    return res.status(200).json({ ok: true });
  }

  if (b.action === 'delete') {
    await db.deleteUser(user.id);
    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: 'Action inconnue.' });
});
