import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

async function run() {
  try {
    console.log("Testing with key:", process.env.GEMINI_API_KEY);
    const result = await model.generateContent('Hi');
    console.log("Result:", await result.response.text());
  } catch (err) {
    console.error("Error:", err);
  }
}
run();
