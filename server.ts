import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  // Gemini Live API Proxy Endpoint
  app.post('/api/gemini/generate', async (req: Request, res: Response) => {
    const body = req.body as {
      prompt?: unknown;
      category?: unknown;
      requestedModelName?: unknown;
    };

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const category =
      typeof body.category === 'string' ? body.category.trim() : 'General';
    const requestedModelName =
      typeof body.requestedModelName === 'string'
        ? body.requestedModelName.trim()
        : 'Gemini 4 Hydrogen';

    if (!prompt || prompt.length > 8000) {
      res.status(400).json({
        ok: false,
        fallback: true,
        error: '프롬프트는 1자 이상 8,000자 이하로 입력해 주세요.',
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(200).json({
        ok: false,
        fallback: true,
        reason: 'MISSING_API_KEY',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: `당신은 Google Gemini Advanced 생태계(${category}, 선택 티어: ${requestedModelName})의 한국어 AI 어시스턴트입니다. 핵심을 명확하게 구조화해 실용적인 답변을 간결하게 작성해 주세요.`,
        },
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(200).json({
          ok: false,
          fallback: true,
          reason: 'EMPTY_RESPONSE',
        });
        return;
      }

      res.json({
        ok: true,
        fallback: false,
        model: 'gemini-4-hydrogen',
        text,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      res.status(200).json({
        ok: false,
        fallback: true,
        reason: 'UPSTREAM_ERROR',
        error: message,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
