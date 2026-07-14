import express from 'express';
import { addSubject, getSubjectsByClass } from '../controllers/subjectController.js';

const router = express.Router();

// Route: POST /api/subjects/add (Subject daalne ke liye)
router.post('/add', addSubject);

// Route: GET /api/subjects/:className (Class ke subjects dekhne ke liye)
router.get('/:className', getSubjectsByClass);

export default router;