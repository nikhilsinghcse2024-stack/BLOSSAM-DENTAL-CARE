import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Optional Gemini enhancement for the Smile & Skin Guide.
  // Never exposes API keys to the browser; returns { enhanced: false } cleanly on any issue
  // so the client silently uses its deterministic local generator.
  app.post('/api/guide', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.json({ enhanced: false });
    }

    const { region, duration, visitTime } = req.body ?? {};
    const validRegions = ['teeth', 'gums', 'kids', 'braces', 'skin', 'hair'];
    if (!validRegions.includes(region)) {
      return res.status(400).json({ enhanced: false });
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
        contents: `Visitor selected region: "${region}", duration: "${duration ?? 'ongoing-checkup'}", preferred time: "${visitTime ?? 'flexible'}". Write a gentle, reassuring pre-consultation preview for Blossam Dental Care (Sikandra, Agra).`,
        config: {
          systemInstruction:
            'You write calm, reassuring, non-diagnostic pre-visit guidance for a private dental and skin clinic in India. Strictly NEVER diagnose, NEVER name medications or prescriptions, NEVER promise permanent or guaranteed results, NEVER use superlatives like best or painless. Keep every sentence concise, warm, and plain-language.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              consultationType: {
                type: Type.STRING,
                description: 'Short consultation title, e.g., General Dental Consultation',
              },
              visibleTip: {
                type: Type.STRING,
                description: 'One calm, practical preparation tip (1-2 sentences).',
              },
              whatDoctorMayExamine: {
                type: Type.STRING,
                description: 'Brief note on what the doctor or aesthetician checks during consultation.',
              },
              lockedWhatToPrepare: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Three short checklist items on what to bring or note.',
              },
              lockedCareUntilVisit: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Three short, gentle non-medical comfort/hygiene habits until the visit.',
              },
            },
          },
        },
      });

      const raw = (response.text ?? '').trim();
      if (!raw) {
        return res.json({ enhanced: false });
      }
      const parsed = JSON.parse(raw);
      return res.json({ enhanced: true, ...parsed });
    } catch {
      return res.json({ enhanced: false });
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
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Blossam Dental Care server listening on http://localhost:${PORT}`);
  });
}

startServer();
