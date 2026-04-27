import { db } from '../db';

export const escrowService = {
  async create(invoice_id: string, investor_wallet: string, amount: number) {
    const { rows } = await db.query(
      `INSERT INTO escrows (invoice_id, investor_wallet, amount, status)
       VALUES ($1, $2, $3, 'locked') RETURNING *`,
      [invoice_id, investor_wallet, amount]
    );
    return rows[0];
  },

  async getByInvoice(invoice_id: string) {
    const { rows } = await db.query('SELECT * FROM escrows WHERE invoice_id = $1', [invoice_id]);
    return rows[0] ?? null;
  },

  async release(invoice_id: string) {
    const { rows } = await db.query(
      "UPDATE escrows SET status = 'released' WHERE invoice_id = $1 RETURNING *",
      [invoice_id]
    );
    return rows[0];
  },

  async refund(invoice_id: string) {
    const { rows } = await db.query(
      "UPDATE escrows SET status = 'refunded' WHERE invoice_id = $1 RETURNING *",
      [invoice_id]
    );
    return rows[0];
  },
};
