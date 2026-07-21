import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

// @desc    Chat with AI Teacher
// @route   POST /api/ai/chat
// @access  Private (Student)
export const chatWithAITeacher = async (req: Request, res: Response): Promise<void> => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      res.status(400).json({ message: 'Prompt is required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ message: 'AI Service not configured. GEMINI_API_KEY is missing.' });
      return;
    }

    // Initialize the standard stable SDK
    const genAI = new GoogleGenerativeAI(apiKey);

    const systemInstruction = `You are a knowledgeable, patient, and encouraging AI Academic Mentor for the EduMind platform.
Your goal is to help students learn, understand complex topics, and debug code.
Do not just give the direct answer; explain the concept clearly with examples.
Format your responses using clear markdown with headers, bullet points, and code blocks where needed.
Be concise but thorough.`;

    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction,
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
      },
    });

    const response = await result.response;
    res.status(200).json({ text: response.text() });
  } catch (error: any) {
    console.error('AI Chat Error:', error?.message || error);
    res.status(500).json({ message: error?.message || 'Failed to generate AI response' });
  }
};

// @desc    Review and Grade Resume
// @route   POST /api/ai/resume-review
// @access  Private (Student)
export const reviewResume = async (req: Request, res: Response): Promise<void> => {
  try {
    const { resumeData } = req.body;

    if (!resumeData) {
      res.status(400).json({ message: 'Resume details are required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ message: 'AI Service not configured.' });
      return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const systemInstruction = `You are a professional Executive Recruiter, Resume Analyst, and Career Coach.
Analyze the provided resume data and return a JSON evaluation response.
The response must contain:
1. "score" (number from 0 to 100 representing how strong the resume is).
2. "feedback" (a brief overall career summary / impression).
3. "improvements" (an array of strings with actionable, specific suggestions to make it better, focusing on action verbs, metrics, and formatting).
4. "atsIssues" (an array of strings showing potential ATS scanner compatibility issues).

DO NOT wrap the output in markdown code blocks. Return ONLY valid, parseable JSON. Do not include any other conversational text.`;

    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction,
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: JSON.stringify(resumeData) }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    });

    const response = await result.response;
    res.status(200).json(JSON.parse(response.text()));
  } catch (error: any) {
    console.error('Resume Review Error:', error?.message || error);
    res.status(500).json({ message: error?.message || 'Failed to analyze resume' });
  }
};

