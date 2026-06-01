import { OpenAI } from 'openai';
import ollama from 'ollama';
import { FLASHCARD_SYSTEM_PROMPT } from '../constants/prompts.js';

// Initialize OpenAI client dynamically
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * Generates flashcards from a text transcript using either Local Ollama or OpenAI.
 * @param {string} transcript - The text content to analyze.
 * @returns {Promise<Object>} The parsed JSON flashcard data.
 */
export const generateFlashcards = async (transcript) => {
  const provider = process.env.LLM_PROVIDER || 'ollama';

  if (provider === 'openai') {
    // Cloud Execution Pathway
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Lightweight, fast, and cheap for hackathons
      response_format: { type: "json_object" }, // Enforces structured output
      messages: [
        { role: 'system', content: FLASHCARD_SYSTEM_PROMPT },
        { role: 'user', content: `Analyze this transcript:\n\n${transcript}` },
      ],
    });
    return JSON.parse(response.choices[0].message.content);
  } else {
    // Local Execution Pathway (Ollama)
    // Make sure you have run `ollama run llama3` or similar model locally
    const response = await ollama.chat({
      model: 'llama3', 
      format: 'json', // Forces Ollama to reply in strict JSON format
      messages: [
        { role: 'system', content: FLASHCARD_SYSTEM_PROMPT },
        { role: 'user', content: `Analyze this transcript:\n\n${transcript}` },
      ],
    });
    return JSON.parse(response.message.content);
  }
};