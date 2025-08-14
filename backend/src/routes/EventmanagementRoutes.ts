import { Router } from 'express';
import EventmanagementController from '../controllers/EventmanagementController';

const router = Router();

router.get('/', EventmanagementController.getAll);
router.get('/:id', EventmanagementController.getById);
router.post('/', EventmanagementController.create);
router.put('/:id', EventmanagementController.update);
router.delete('/:id', EventmanagementController.delete);

export default router;
