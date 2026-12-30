import cors from 'cors';
import express from 'express';
import { connectToDatabase, getDatabaseState } from './config/db.js';
import { ContactMessage } from './models/ContactMessage.js';
import { generateAssistantReply } from './services/gemini.js';
import { loadPortfolioData } from './services/portfolioContext.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateContactPayload(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  const fieldErrors = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3 || subject.length > 150) {
    fieldErrors.subject = 'Subject must be between 3 and 150 characters.';
  }
  if (message.length < 10 || message.length > 2000) {
    fieldErrors.message = 'Message must be between 10 and 2000 characters.';
  }

  return {
    isValid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    cleaned: { name, email, subject, message },
  };
}

export function createApp() {
  const app = express();
  const portfolio = loadPortfolioData();

  const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy.'));
      },
      credentials: false,
    }),
  );

  app.use(express.json({ limit: '100kb' }));

  const router = express.Router();

  router.get('/health', async (_req, res) => {
    if (process.env.MONGODB_URI?.trim() && getDatabaseState().state !== 'connected') {
      await connectToDatabase();
    }

    res.json({
      status: 'ok',
      service: 'swadhin-raj-portfolio-api',
      database: getDatabaseState(),
      assistant: {
        name: portfolio.assistant.name,
        model: process.env.GEMINI_MODEL?.trim() || portfolio.assistant.modelId,
        configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      },
      timestamp: new Date().toISOString(),
    });
  });

  router.post('/contact', async (req, res) => {
    const validation = validateContactPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        ok: false,
        error: 'Please review the highlighted contact form fields.',
        fieldErrors: validation.fieldErrors,
      });
    }

    const dbStatus = await connectToDatabase();
    if (!dbStatus.connected) {
      return res.status(503).json({
        ok: false,
        code: 'DATABASE_UNAVAILABLE',
        error:
          'Message storage is not configured yet (MONGODB_URI missing or unreachable). Configure MONGODB_URI on the backend to persist submissions.',
      });
    }

    try {
      const saved = await ContactMessage.create(validation.cleaned);
      return res.status(201).json({
        ok: true,
        id: String(saved._id),
        message: 'Your message has been received and saved successfully.',
      });
    } catch (error) {
      return res.status(500).json({
        ok: false,
        error:
          error instanceof Error
            ? `Failed to save your message: ${error.message}`
            : 'Unexpected error saving your message.',
      });
    }
  });

  router.post('/chat', async (req, res) => {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const history = req.body?.history;

    if (!message || message.length > 1500) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter a question between 1 and 1500 characters.',
      });
    }

    try {
      const result = await generateAssistantReply({ message, history });
      return res.json({
        ok: true,
        reply: result.reply,
        model: result.model,
      });
    } catch (error) {
      const statusCode =
        error && typeof error === 'object' && 'statusCode' in error && typeof error.statusCode === 'number'
          ? error.statusCode
          : 500;
      const code =
        error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
          ? error.code
          : 'ASSISTANT_ERROR';

      return res.status(statusCode).json({
        ok: false,
        code,
        error: error instanceof Error ? error.message : 'Unable to process assistant request.',
      });
    }
  });

  // Mount on both /api and / so local Vite proxy (/api/*) and Vercel serverless routing work identically.
  app.use('/api', router);
  app.use('/', router);

  app.use((err, _req, res, next) => {
    if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
      return res.status(400).json({ ok: false, error: 'Malformed JSON payload.' });
    }
    if (err) {
      return res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Internal server error.',
      });
    }
    return next();
  });

  return app;
}

const app = createApp();
export default app;
