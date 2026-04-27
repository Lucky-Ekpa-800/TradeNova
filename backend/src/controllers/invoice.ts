import { Request, Response, NextFunction } from 'express';
import { invoiceService } from '../services/invoice';
import { escrowService } from '../services/escrow';
import { reputationService } from '../services/reputation';
import { db } from '../db';

export const invoiceController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const invoice = await invoiceService.create(req.body);
      await db.query(
        'INSERT INTO transactions (type, wallet, invoice_id, amount) VALUES ($1,$2,$3,$4)',
        ['invoice_created', invoice.issuer_wallet, invoice.id, invoice.amount]
      );
      res.status(201).json(invoice);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const invoice = await invoiceService.getById(req.params.id);
      if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
      const escrow = await escrowService.getByInvoice(req.params.id);
      res.json({ ...invoice, escrow: escrow ?? null });
    } catch (err) {
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const invoices = await invoiceService.list();
      res.json(invoices);
    } catch (err) {
      next(err);
    }
  },

  async fund(req: Request, res: Response, next: NextFunction) {
    try {
      const { invoice_id, investor_wallet } = req.body as {
        invoice_id: string;
        investor_wallet: string;
      };
      const invoice = await invoiceService.getById(invoice_id);
      if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
      if (invoice.status !== 'pending') {
        return res.status(400).json({ error: 'Invoice is not available for funding' });
      }

      await invoiceService.markFunded(invoice_id, investor_wallet);
      const escrow = await escrowService.create(invoice_id, investor_wallet, invoice.amount);
      await db.query(
        'INSERT INTO transactions (type, wallet, invoice_id, amount) VALUES ($1,$2,$3,$4)',
        ['invoice_funded', investor_wallet, invoice_id, invoice.amount]
      );
      res.json({ invoice_id, escrow });
    } catch (err) {
      next(err);
    }
  },
};
