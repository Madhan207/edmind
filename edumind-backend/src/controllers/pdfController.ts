import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
const pdfParse = require('pdf-parse-new');
import mammoth from 'mammoth';

// Helper function to extract text based on file type
const extractTextFromFile = async (file: Express.Multer.File): Promise<string> => {
  const mimeType = file.mimetype;
  const originalname = file.originalname.toLowerCase();

  if (mimeType === 'application/pdf' || originalname.endsWith('.pdf')) {
    const pdfData = await pdfParse(file.buffer);
    return pdfData.text;
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
    originalname.endsWith('.docx') || originalname.endsWith('.doc')
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    return result.value;
  } else {
    throw new Error('Unsupported file format. Please upload a PDF or DOCX file.');
  }
};

export const analyzePDF = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No document file uploaded' });
      return;
    }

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

    // Extract text from the buffer
    const documentText = await extractTextFromFile(req.file);

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction: 'You are an AI Document Assistant. You will be provided with the extracted text of a document, followed by a user question. Answer the question accurately based ONLY on the provided document text.',
    });

    const fullPrompt = `Document Content:\n${documentText}\n\nUser Question:\n${prompt}`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
      generationConfig: {
        temperature: 0.3, // Lower temperature for more factual extraction
      },
    });

    const response = await result.response;
    res.status(200).json({ text: response.text() });
  } catch (error: any) {
    console.error('Document Analysis Error:', error?.message || error);
    res.status(500).json({ message: error?.message || 'Failed to analyze document' });
  }
};

export const generateSmartNotes = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No document file uploaded' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ message: 'AI Service not configured.' });
      return;
    }

    const documentText = await extractTextFromFile(req.file);

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction: 'You are an expert Academic Tutor. Generate structured, smart study notes based on the provided document. Include a summary, key takeaways, and flashcard questions.',
    });

    const fullPrompt = `Generate comprehensive study notes for the following document text:\n\n${documentText}`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
      generationConfig: {
        temperature: 0.5,
      },
    });

    const response = await result.response;
    res.status(200).json({ text: response.text() });
  } catch (error: any) {
    console.error('Smart Notes Generation Error:', error?.message || error);
    res.status(500).json({ message: error?.message || 'Failed to generate smart notes' });
  }
};
