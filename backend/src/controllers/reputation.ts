import { Request, Response, NextFunction } from 'express';
import { reputationService } from '../services/reputation';

export const reputationController = {
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await reputationService.getOrCreate(req.params.wallet);
      res.json(user);
    } catch (err) {
      next(err);
    }
  },
};
