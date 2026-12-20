import { aiConfigured } from './_lib/ai.js';
import { databaseUrl } from './_lib/db.js';
import { handler } from './_lib/http.js';

export default handler(async (_req, res) => {
  res.status(200).json({
    ok: true,
    database: Boolean(databaseUrl()),
    jwt: Boolean(process.env.JWT_SECRET),
    ai: aiConfigured()
  });
});
