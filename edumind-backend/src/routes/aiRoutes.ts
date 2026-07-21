import express from 'express';
import { chatWithAITeacher, reviewResume } from '../controllers/aiController';
import { protect } from '../middleware/authMiddleware';
import { analyzePDF, generateSmartNotes } from '../controllers/pdfController';
import { executeCode } from '../controllers/codeController';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/chat', protect, chatWithAITeacher);
router.post('/pdf', protect, upload.single('file'), analyzePDF);
router.post('/smart-notes', protect, upload.single('file'), generateSmartNotes);
router.post('/execute', protect, executeCode);
router.post('/resume-review', protect, reviewResume);

export default router;
