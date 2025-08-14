import { Router } from 'express';
import ContentsharingController from '../controllers/ContentsharingController';

const router = Router();

router.get('/', ContentsharingController.getAll);
router.get('/:id', ContentsharingController.getById);
router.post('/', ContentsharingController.create);
router.put('/:id', ContentsharingController.update);
router.delete('/:id', ContentsharingController.delete);

export default router;
