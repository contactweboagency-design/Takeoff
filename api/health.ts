import { handler } from './_lib/http.js';

export default handler(async (_req, res) => {
  res.status(200).json({
    ok: true,
    database: Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL),
    jwt: Boolean(process.env.JWT_SECRET)
  });
});
