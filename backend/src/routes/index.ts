import { Router } from 'express';
import { invoiceController } from '../controllers/invoice';
import { escrowController } from '../controllers/escrow';
import { reputationController } from '../controllers/reputation';

const router = Router();

router.post('/invoice/create', invoiceController.create);
router.get('/invoice/list', invoiceController.list);
router.get('/invoice/:id', invoiceController.getById);
router.post('/invoice/fund', invoiceController.fund);

router.post('/escrow/release', escrowController.release);

router.get('/reputation/:wallet', reputationController.get);

export default router;
