import express from 'express';
import { protect, admin } from '../middleware/authMiddleware';
import { getStudents, getFaculty, updateStudentAcademicData, deleteUser, onboardStudent, createUser, updateUser } from '../controllers/userController';

const router = express.Router();

router.route('/').post(protect, admin, createUser);
router.route('/students').get(protect, getStudents);
router.route('/students/:id/academic').put(protect, updateStudentAcademicData);
router.route('/students/:id/onboard').put(protect, onboardStudent);
router.route('/faculty').get(protect, getFaculty);
router.route('/:id')
  .put(protect, admin, updateUser)
  .delete(protect, admin, deleteUser); // Adjusted to admin middleware

export default router;
