import { db } from '../db';

export const reputationService = {
  async getOrCreate(wallet: string) {
    const { rows } = await db.query('SELECT * FROM users WHERE wallet = $1', [wallet]);
    if (rows[0]) return rows[0];
    const { rows: created } = await db.query(
      'INSERT INTO users (wallet, reputation_score) VALUES ($1, 100) RETURNING *',
      [wallet]
    );
    return created[0];
  },

  async increase(wallet: string, delta = 10) {
    const { rows } = await db.query(
      `INSERT INTO users (wallet, reputation_score) VALUES ($1, $2)
       ON CONFLICT (wallet) DO UPDATE SET reputation_score = users.reputation_score + $2 RETURNING *`,
      [wallet, delta]
    );
    return rows[0];
  },

  async decrease(wallet: string, delta = 10) {
    const { rows } = await db.query(
      `INSERT INTO users (wallet, reputation_score) VALUES ($1, GREATEST(0, 100 - $2))
       ON CONFLICT (wallet) DO UPDATE SET reputation_score = GREATEST(0, users.reputation_score - $2) RETURNING *`,
      [wallet, delta]
    );
    return rows[0];
  },
};
