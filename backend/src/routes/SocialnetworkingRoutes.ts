import { Router } from 'express';
import SocialnetworkingController from '../controllers/SocialnetworkingController';

const router = Router();

router.get('/', SocialnetworkingController.getAll);
router.get('/:id', SocialnetworkingController.getById);
router.post('/', SocialnetworkingController.create);
router.put('/:id', SocialnetworkingController.update);
router.delete('/:id', SocialnetworkingController.delete);

export default router;
