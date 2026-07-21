import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
  getStudentProgress,
  getPlatformMetrics,
  getAllSubmissions,
} from '../controllers/analyticsController';

const router = express.Router();

router.route('/progress').get(protect, getStudentProgress);
router.route('/platform').get(protect, getPlatformMetrics);
router.route('/submissions').get(protect, getAllSubmissions);

export default router;
