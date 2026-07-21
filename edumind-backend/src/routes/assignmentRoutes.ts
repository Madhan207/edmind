import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
  createAssignment,
  getAssignments,
  submitAssignment,
  getMySubmissions,
  getFacultySubmissions,
  reviewSubmission
} from '../controllers/assignmentController';

const router = express.Router();

router.route('/')
  .get(protect, getAssignments)
  .post(protect, createAssignment);

router.route('/submissions')
  .get(protect, getMySubmissions);

router.route('/faculty-submissions')
  .get(protect, getFacultySubmissions);

router.route('/:id/submit')
  .post(protect, submitAssignment);

router.route('/submissions/:id/review')
  .put(protect, reviewSubmission);

export default router;
