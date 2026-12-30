import { GoogleGenAI } from '@google/genai';
import { buildAssistantSystemInstruction, loadPortfolioData } from './portfolioContext.js';

const DEFAULT_MODEL_ID = 'gemini-helium';

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];

  return history
    .slice(-12)
    .filter(
      (entry) =>
        entry &&
        (entry.role === 'user' || entry.role === 'model') &&
        typeof entry.text === 'string' &&
        entry.text.trim().length > 0,
    )
    .map((entry) => ({
      role: entry.role,
      parts: [{ text: entry.text.trim().slice(0, 1500) }],
    }));
}

/**
 * Generates a grounded conversational reply from Raj's AI Assistant
 * via the server-side Gemini API key and configured model ID ("gemini-helium").
 */
export async function generateAssistantReply({ message, history }) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const portfolio = loadPortfolioData();
  const modelId = process.env.GEMINI_MODEL?.trim() || portfolio.assistant.modelId || DEFAULT_MODEL_ID;

  if (!apiKey) {
    const error = new Error(
      'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY to .env to enable live AI responses.',
    );
    error.statusCode = 503;
    error.code = 'GEMINI_NOT_CONFIGURED';
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });
  const systemInstruction = buildAssistantSystemInstruction(portfolio);
  const contents = [
    ...sanitizeHistory(history),
    {
      role: 'user',
      parts: [{ text: message.trim() }],
    },
  ];

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 512,
      },
    });

    const text = response?.text?.trim();
    if (!text) {
      const emptyErr = new Error('The assistant returned an empty response. Please try phrasing your question again.');
      emptyErr.statusCode = 502;
      emptyErr.code = 'GEMINI_EMPTY_RESPONSE';
      throw emptyErr;
    }

    return {
      reply: text,
      model: modelId,
    };
  } catch (err) {
    if (err && typeof err === 'object' && 'statusCode' in err) {
      throw err;
    }

    const upstream = new Error(
      err instanceof Error && err.message
        ? `Assistant request failed: ${err.message}`
        : 'Unable to reach Gemini API right now. Please try again shortly.',
    );
    upstream.statusCode = 502;
    upstream.code = 'GEMINI_UPSTREAM_ERROR';
    throw upstream;
  }
}
