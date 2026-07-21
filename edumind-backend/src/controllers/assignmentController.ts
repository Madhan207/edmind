import { Request, Response } from 'express';
import Assignment from '../models/Assignment';
import Submission from '../models/Submission';
import { GoogleGenerativeAI } from '@google/generative-ai';

// @desc    Create a new assignment
// @route   POST /api/assignments
// @access  Private (Faculty/Admin)
export const createAssignment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, dueDate, subject, department, semester, difficulty, maxMarks, rubric } = req.body;
    
    // In auth middleware, we should attach req.user, but since we are using any for now, cast it
    const userId = (req as any).user._id;

    const assignment = await Assignment.create({
      title,
      description,
      subject,
      department,
      semester,
      difficulty,
      maxMarks,
      rubric,
      dueDate,
      createdBy: userId,
    });

    res.status(201).json(assignment);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get all active assignments
// @route   GET /api/assignments
// @access  Private
export const getAssignments = async (req: Request, res: Response): Promise<void> => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 }).populate('createdBy', 'name');
    res.status(200).json(assignments);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Submit an assignment and get AI grade
// @route   POST /api/assignments/:id/submit
// @access  Private (Student)
export const submitAssignment = async (req: Request, res: Response): Promise<void> => {
  try {
    const assignmentId = req.params.id;
    const { content } = req.body;
    const userId = (req as any).user._id;

    if (!content) {
      res.status(400).json({ message: 'Submission content is required.' });
      return;
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      res.status(404).json({ message: 'Assignment not found.' });
      return;
    }

    // Check if already submitted
    const existingSubmission = await Submission.findOne({ assignmentId, studentId: userId });
    if (existingSubmission) {
      res.status(400).json({ message: 'You have already submitted this assignment.' });
      return;
    }

    // Evaluate using Gemini AI
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ message: 'AI Service not configured.' });
      return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const systemInstruction = `You are an expert academic evaluator acting as a strict but fair professor.
You are given an ASSIGNMENT DESCRIPTION (including difficulty, max marks, and a rubric) and a STUDENT SUBMISSION.
Evaluate the student's submission thoroughly. Check for:
1. Understanding & Accuracy
2. Content Quality & Formatting
3. Code Quality (if coding is involved)
4. Grammar & Presentation
5. Originality / Plagiarism Risk (estimate based on common internet patterns)

You MUST output your evaluation EXACTLY in the following JSON format (no markdown code blocks, no other text):
{
  "score": <number between 0 and maxMarks>,
  "feedback": "<detailed overall constructive feedback>",
  "detailedEvaluation": {
    "understanding": <score out of 20>,
    "contentQuality": <score out of 20>,
    "grammar": <score out of 20>,
    "originality": <score out of 20>,
    "presentation": <score out of 20>,
    "strengths": ["string", "string"],
    "weaknesses": ["string", "string"],
    "suggestions": ["string", "string"]
  }
}`;

    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction,
    });

    const prompt = `ASSIGNMENT DESCRIPTION:
Title: ${assignment.title}
Subject: ${assignment.subject}
Difficulty: ${assignment.difficulty}
Max Marks: ${assignment.maxMarks}
Description: ${assignment.description}
Rubric: ${assignment.rubric || 'None provided. Use standard academic evaluation.'}

STUDENT SUBMISSION:
${content}`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1, // Very low temp for consistent grading
      },
    });

    const responseText = await result.response.text();
    
    // Parse the JSON response
    let aiScore = 0;
    let aiFeedback = 'Failed to generate feedback.';
    let detailedEvaluation = {};
    
    try {
      // Strip out markdown code blocks if the AI disobeyed instructions
      const cleanJsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJsonStr);
      aiScore = parsed.score || 0;
      aiFeedback = parsed.feedback || 'No feedback provided.';
      detailedEvaluation = parsed.detailedEvaluation || {};
    } catch (e) {
      console.error('Failed to parse AI grading JSON:', responseText);
      aiFeedback = responseText; // Fallback to raw text
    }

    // Save submission
    const submission = await Submission.create({
      assignmentId,
      studentId: userId,
      content,
      aiScore,
      aiFeedback,
      detailedEvaluation,
      status: 'Pending Review', // Set to pending review so Faculty can override
      isGraded: true,
    });

    res.status(201).json(submission);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get student's submissions
// @route   GET /api/assignments/submissions
// @access  Private (Student)
export const getMySubmissions = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user._id;
    const submissions = await Submission.find({ studentId: userId }).populate('assignmentId', 'title subject maxMarks difficulty');
    res.status(200).json(submissions);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get all submissions for a faculty's assignments
// @route   GET /api/assignments/faculty-submissions
// @access  Private (Faculty)
export const getFacultySubmissions = async (req: Request, res: Response): Promise<void> => {
  try {
    const facultyId = (req as any).user._id;
    // Find all assignments by this faculty
    const assignments = await Assignment.find({ createdBy: facultyId });
    const assignmentIds = assignments.map(a => a._id);
    
    const submissions = await Submission.find({ assignmentId: { $in: assignmentIds } })
      .populate('assignmentId', 'title maxMarks subject')
      .populate('studentId', 'name email');
      
    res.status(200).json(submissions);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Faculty review and override AI score
// @route   PUT /api/assignments/submissions/:id/review
// @access  Private (Faculty)
export const reviewSubmission = async (req: Request, res: Response): Promise<void> => {
  try {
    const { facultyScore, facultyFeedback, status } = req.body;
    
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { facultyScore, facultyFeedback, status: status || 'Published' },
      { new: true }
    );
    
    if (!submission) {
      res.status(404).json({ message: 'Submission not found' });
      return;
    }
    
    res.status(200).json(submission);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
