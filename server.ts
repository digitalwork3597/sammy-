import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Route: Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API Route: AI Watch Concierge & Horology Advisor
  app.post('/api/concierge', async (req, res) => {
    try {
      const { occasion, attire, wristPreference, styleFocus, question } = req.body;

      const ai = getAiClient();
      const prompt = `You are ChronoX's Master Horologist & Personal Luxury Watch Concierge.
Client Profile & Inquiry:
- Occasion: ${occasion || 'General Luxury Wear'}
- Attire: ${attire || 'Formal/Business/Casual'}
- Wrist/Sizing Preference: ${wristPreference || 'Standard 40-42mm'}
- Style Focus: ${styleFocus || 'Mechanical / Tourbillon / Chronograph / Vintage / Skeleton'}
- Inquiry: ${question || 'Recommend the ideal timepiece and explain why it suits my style, including strap pairing advice and horological features.'}

Provide a refined, high-end recommendation in JSON format with the following fields:
{
  "recommendedModelName": "e.g., ChronoX Royal Tourbillon Mark IV",
  "archetype": "e.g., Grand Complication / Haute Horlogerie",
  "explanation": "2-3 polished sentences explaining why this fits the client's occasion and attire.",
  "keyComplications": ["e.g., Flying Tourbillon at 6 o'clock", "72-Hour Power Reserve Indicator", "Sapphire Crystal Exhibition Caseback"],
  "stylingTip": "Personalized advice on pairing strap, cufflinks, or attire colors.",
  "engravingSuggestion": "A sophisticated short motto or date inscription suggestion for the watch caseback."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const text = response.text || '{}';
      const result = JSON.parse(text);
      res.json({ success: true, recommendation: result });
    } catch (error: any) {
      console.error('Concierge Error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate horology recommendation',
        fallback: {
          recommendedModelName: 'ChronoX Royal Tourbillon Mark IV',
          archetype: 'Grand Complication',
          explanation: 'A classic choice with hand-finished bevels and a exposed movement, perfect for black-tie galas or executive boardrooms.',
          keyComplications: ['Flying Tourbillon', 'Power Reserve Indicator', '316L Rose Gold Case'],
          stylingTip: 'Pair with a dark alligator leather strap and rose gold cufflinks for maximum elegance.',
          engravingSuggestion: 'Aeterno Tempore - 2026',
        }
      });
    }
  });

  // API Route: Custom Caseback Engraving Assistant
  app.post('/api/engrave-ideas', async (req, res) => {
    try {
      const { recipient, occasion, theme } = req.body;
      const ai = getAiClient();
      const prompt = `Generate 4 elegant, short, luxury watch caseback engraving ideas (under 35 characters each) for recipient: "${recipient || 'Self'}", occasion: "${occasion || 'Milestone'}", theme: "${theme || 'Timeless'}". Return a JSON array of strings.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const ideas = JSON.parse(response.text || '[]');
      res.json({ success: true, ideas });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        ideas: [
          'Vincit Qui Se Vincit',
          'Forever in Time • 2026',
          'Carpe Diem - To New Heights',
          'Legacy Written in Gold',
        ],
      });
    }
  });

  // Vite development middleware vs Static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ChronoX Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
