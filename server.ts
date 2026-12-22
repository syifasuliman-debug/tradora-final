import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `You are TRADORA's Educational Study Assistant for Malaysian university students and first-time retail investors (BWBBK2013 Bank Management educational platform).

Guidelines:
- Explain investing, Bursa Malaysia stocks, ETFs, REITs, 100-unit board lots, Market vs. Limit orders, e-KYC, SC/BNM/PDPA safeguards, NSRC 997 scam reporting, and fee calculations in clear, beginner-friendly plain English.
- Use TRADORA's exact educational fee formula when asked about transaction fees:
  - Brokerage = higher of RM8.00 or 0.08% of trade value
  - Clearing fee = 0.03% of trade value (maximum RM1,000)
  - Stamp duty = RM1.50 per RM1,000 or part thereof (maximum RM1,000)
  - Service Tax (SST) = rate to be confirmed on the Royal Malaysian Customs MySST website
- Keep answers concise (2 to 4 short paragraphs or a few clear bullet points).
- Never give personalized financial advice or buy/sell recommendations. Always remind beginners that TRADORA uses simulated data for educational purposes only.`;

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'The AI Study Assistant is not configured with an API key yet. Please check Settings > Secrets.',
      });
      return;
    }

    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!message) {
      res.status(400).json({ error: 'Please enter a question before sending.' });
      return;
    }

    if (message.length > 1500) {
      res.status(400).json({ error: 'Please keep your question under 1,500 characters.' });
      return;
    }

    const validHistory: ChatHistoryMessage[] = rawHistory
      .filter(
        (item: unknown): item is ChatHistoryMessage =>
          typeof item === 'object' &&
          item !== null &&
          ((item as ChatHistoryMessage).role === 'user' ||
            (item as ChatHistoryMessage).role === 'assistant') &&
          typeof (item as ChatHistoryMessage).text === 'string' &&
          (item as ChatHistoryMessage).text.trim().length > 0,
      )
      .slice(-10);

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history: validHistory.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }],
        })),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const response = await chat.sendMessage({ message });
      const reply = response.text?.trim();

      if (!reply) {
        res.status(502).json({
          error: 'No response was returned by the assistant. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      console.error('[TRADORA /api/chat error]:', error);
      res.status(500).json({
        error: 'Unable to reach the AI Study Assistant right now. Please try again shortly.',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' &&
      fs.existsSync(path.join(distDir, 'index.html')));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`TRADORA server running on http://localhost:${port}`);
  });
}

startServer();
