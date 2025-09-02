import { Router } from 'express';
import { getUserById, getUsers, toggleUserStatus } from '../controllers/userController';
import { authenticate } from '../middleware/authMeddleware';
import { validateUserId } from '../middleware/validation';

const router = Router();

router.use(authenticate);
router.get('/:id', validateUserId, getUserById);
router.get('/', getUsers);
router.patch('/:id/toggle-status', validateUserId, toggleUserStatus);

export default router;