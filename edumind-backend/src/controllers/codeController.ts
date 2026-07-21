import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const executeCode = async (req: Request, res: Response): Promise<void> => {
  try {
    const { language, code } = req.body;

    if (!language || !code) {
      res.status(400).json({ message: 'Language and code are required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ message: 'AI Service not configured. GEMINI_API_KEY is missing.' });
      return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    const systemInstruction = `You are a strict code execution engine (compiler/interpreter). 
The user will provide code in ${language}. 
Your ONLY job is to execute the code and return EXACTLY what would be printed to the standard output (stdout).
If the code has syntax errors or would throw a runtime exception, return the exact error message as it would appear in the terminal.
DO NOT wrap the output in markdown code blocks. DO NOT provide any explanations. DO NOT talk to the user. JUST return the raw text output.`;

    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-flash-lite',
      systemInstruction,
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: code }] }],
      generationConfig: {
        temperature: 0.1, // Keep it highly deterministic
      },
    });

    const response = await result.response;
    const output = response.text();

    res.status(200).json({
      output: output,
      stderr: '', // We treat AI simulated output entirely as standard output for simplicity
      stdout: output,
    });
  } catch (error: any) {
    console.error('Code Execution Error:', error?.message || error);
    res.status(500).json({ message: error?.message || 'Failed to execute code via AI engine' });
  }
};
