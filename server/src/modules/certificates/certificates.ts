import type { Request, Response } from "express";
import { db } from "../../database/pool.js";

export async function listCertificates(_req: Request, res: Response) {
  const { rows } = await db.query('SELECT id, name, description, is_ready AS "isReady" FROM certificates ORDER BY id');
  res.json(rows);
}

export async function chooseCertificate(req: Request, res: Response) {
  const id = req.body?.id;
  // The database column holds numbers below 2^31. A bigger one would be a server error.
  if (Number.isInteger(id) && Math.abs(id) < 2 ** 31) {
    const { rows } = await db.query<{ name: string }>(
      `UPDATE profiles SET certificate_id = certificates.id
       FROM certificates
       WHERE user_id = $1 AND certificates.id = $2 AND is_ready
       RETURNING certificates.name`,
      [res.locals.userId, id],
    );
    if (rows[0]) {
      res.json({ certificate: rows[0].name });
      return;
    }
  }
  res.status(400).json({ error: "Choose a certificate from the list" });
}

/** Remembers that this account has seen the pop-up, so it does not open by itself again. */
export async function markAsked(_req: Request, res: Response) {
  await db.query("UPDATE profiles SET asked_certificate = true WHERE user_id = $1", [res.locals.userId]);
  res.status(204).end();
}
