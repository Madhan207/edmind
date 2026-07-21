import express from 'express';
import { protect, admin } from '../middleware/authMiddleware';
import { getNotifications, createNotification } from '../controllers/notificationController';

const router = express.Router();

router.route('/')
  .get(protect, getNotifications)
  .post(protect, admin, createNotification);

export default router;
