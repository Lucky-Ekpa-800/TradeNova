import { Request, Response, NextFunction } from 'express';
import { escrowService } from '../services/escrow';
import { invoiceService } from '../services/invoice';
import { reputationService } from '../services/reputation';
import { db } from '../db';

export const escrowController = {
  async release(req: Request, res: Response, next: NextFunction) {
    try {
      const { invoice_id } = req.body as { invoice_id: string };
      const invoice = await invoiceService.getById(invoice_id);
      if (!invoice) return res.status(404).json({ error: 'Invoice not found' });

      const escrow = await escrowService.release(invoice_id);
      await invoiceService.markPaid(invoice_id);
      await reputationService.increase(invoice.issuer_wallet, 10);
      await db.query(
        'INSERT INTO transactions (type, wallet, invoice_id, amount) VALUES ($1,$2,$3,$4)',
        ['escrow_released', invoice.issuer_wallet, invoice_id, invoice.amount]
      );
      res.json({ escrow, reputation: await reputationService.getOrCreate(invoice.issuer_wallet) });
    } catch (err) {
      next(err);
    }
  },
};
