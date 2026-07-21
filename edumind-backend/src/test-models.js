const dotenv = require('dotenv');
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function listModels() {
  if (!apiKey) {
    console.error('No API key found in .env');
    return;
  }
  
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!res.ok) {
      console.error('Failed to fetch:', res.status, await res.text());
      return;
    }
    
    const data = await res.json();
    console.log('Available Models:');
    data.models.forEach((m) => {
      console.log(`- ${m.name}`);
    });
  } catch (err) {
    console.error('Error fetching models:', err);
  }
}

listModels();
