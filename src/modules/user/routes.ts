import { Router } from 'express';
import { UserController } from './controller';
import { validateCreateUser, validateUpdateUser, validateUserId, validateQueryParams } from '../../middleware/validation';

const router = Router();
const userController = new UserController();

// Routes
router.post('/', validateCreateUser, userController.create.bind(userController));
router.get('/', validateQueryParams, userController.find.bind(userController));
router.get('/:id', validateUserId, userController.findById.bind(userController));
router.put('/:id', validateUserId, validateUpdateUser, userController.update.bind(userController));
router.delete('/:id', validateUserId, userController.delete.bind(userController));

export default router;