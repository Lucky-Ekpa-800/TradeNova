import { db } from '../db';

export interface CreateInvoiceInput {
  issuer_wallet: string;
  amount: number;
  due_date: string;
  description?: string;
}

export const invoiceService = {
  async create(input: CreateInvoiceInput) {
    const { rows } = await db.query(
      `INSERT INTO invoices (issuer_wallet, amount, due_date, description, status)
       VALUES ($1, $2, $3, $4, 'pending') RETURNING *`,
      [input.issuer_wallet, input.amount, input.due_date, input.description ?? '']
    );
    return rows[0];
  },

  async getById(id: string) {
    const { rows } = await db.query('SELECT * FROM invoices WHERE id = $1', [id]);
    return rows[0] ?? null;
  },

  async list() {
    const { rows } = await db.query('SELECT * FROM invoices ORDER BY created_at DESC');
    return rows;
  },

  async markFunded(id: string, investor_wallet: string) {
    await db.query('UPDATE invoices SET status = $1, investor_wallet = $2 WHERE id = $3', [
      'funded',
      investor_wallet,
      id,
    ]);
  },

  async markPaid(id: string) {
    await db.query("UPDATE invoices SET status = 'paid' WHERE id = $1", [id]);
  },
};
