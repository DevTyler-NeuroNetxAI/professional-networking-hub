import { Router } from 'express';
import CommunitymoderationController from '../controllers/CommunitymoderationController';

const router = Router();

router.get('/', CommunitymoderationController.getAll);
router.get('/:id', CommunitymoderationController.getById);
router.post('/', CommunitymoderationController.create);
router.put('/:id', CommunitymoderationController.update);
router.delete('/:id', CommunitymoderationController.delete);

export default router;
