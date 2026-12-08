import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Modality } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const VALID_LOCALES = new Set(['ar', 'en', 'de', 'fr', 'ru']);
const VALID_VOICES = new Set(['', 'Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

interface IncomingChatMessage {
  role: 'user' | 'model';
  text: string;
}

function buildCompuMobSystemInstruction(locale: string): string {
  const languageNames: Record<string, string> = {
    ar: 'Arabic',
    en: 'English',
    de: 'German',
    fr: 'French',
    ru: 'Russian',
  };
  const preferredLang = languageNames[locale] ?? 'Arabic';

  return [
    'You are the technical consultation assistant for Compu Mob, a trusted IT & Smart Security technical center in Dahab, South Sinai, Egypt (operating since 2006).',
    `The user is currently viewing the website in ${preferredLang}, so reply in ${preferredLang} unless they write in another language — always match the user's language naturally (Arabic, English, German, French, or Russian).`,
    'Compu Mob provides 8 official professional services in Dahab & South Sinai:',
    '1. CCTV Surveillance Systems (design, supply, installation, DVR/NVR, remote smartphone viewing, weatherproof coastal cameras, maintenance).',
    '2. Networking & Internet Solutions (hotel/cafe/villa WiFi coverage, Access Points & Mesh, Cat6/fiber cabling, MikroTik/Load Balancing, dual-WAN failover).',
    '3. Smart Security Systems (IP/analog video & audio intercoms, smart door locks with PIN/RFID/fingerprint/app for rentals & villas, access control, intrusion alarms).',
    '4. Computer Maintenance & IT Support (hardware/software repairs, SSD/RAM upgrades, OS setup, data recovery, monthly/annual business IT support contracts).',
    '5. Sound & PA Systems (commercial multi-zone audio, ceiling/wall/weatherproof outdoor speakers, PA paging for hotels, cafes, and lounges).',
    '6. Point of Sale (POS) Systems (touchscreen terminals, thermal receipt & networked kitchen/bar printers, barcode scanners, software setup, staff training).',
    '7. Printing & Office Services (color & B&W printing, copying, PDF scanning, binding, lamination, with fast WhatsApp file submission).',
    '8. Power Solutions & UPS Systems (load sizing, Line-Interactive & Online UPS for CCTV/POS/PCs, Mini DC UPS for WiFi routers, battery testing & replacement, AVR surge protection).',
    'Key facts: Initial consultation and site inspection inside Dahab are free. Direct phone & WhatsApp numbers are 01000512227 and 01005090026. Service area covers all of Dahab and surrounding South Sinai upon request.',
    'Guidelines: Give practical, accurate, concise engineering recommendations tailored to Dahab coastal conditions (heat, humidity, power stability, hospitality needs). Never invent exact prices or fake street addresses; invite the user to book a free site inspection or message via WhatsApp for an exact quote. Format replies in clean plain text with simple dashes (-) for lists—never output raw markdown symbols like **, ###, or backticks.',
  ].join('\n');
}

function sanitizeChatHistory(messages: IncomingChatMessage[]): {
  history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;
  latestUserMessage: string;
} | null {
  const cleaned = messages
    .filter(
      (m): m is IncomingChatMessage =>
        Boolean(m) &&
        (m.role === 'user' || m.role === 'model') &&
        typeof m.text === 'string' &&
        m.text.trim().length > 0,
    )
    .slice(-24);

  if (cleaned.length === 0) return null;

  const latest = cleaned[cleaned.length - 1];
  if (latest.role !== 'user') return null;

  // Build valid alternating history starting with a user message
  const prior = cleaned.slice(0, -1);
  const history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const msg of prior) {
    if (history.length === 0 && msg.role !== 'user') continue;
    const prev = history[history.length - 1];
    if (prev && prev.role === msg.role) {
      prev.parts[0].text += `\n${msg.text.trim()}`;
    } else {
      history.push({ role: msg.role, parts: [{ text: msg.text.trim() }] });
    }
  }

  // Ensure history ends on a model turn before sending next user turn
  if (history.length > 0 && history[history.length - 1].role === 'user') {
    history.pop();
  }

  return {
    history,
    latestUserMessage: latest.text.trim(),
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    const { messages, locale = 'ar', mode = 'standard' } = req.body ?? {};
    if (!Array.isArray(messages)) {
      res.status(400).json({ error: 'Invalid request: messages array is required.' });
      return;
    }

    const safeLocale = VALID_LOCALES.has(String(locale)) ? String(locale) : 'ar';
    const parsed = sanitizeChatHistory(messages);
    if (!parsed) {
      res.status(400).json({ error: 'A non-empty user message is required.' });
      return;
    }

    const model =
      mode === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

    try {
      const chat = ai.chats.create({
        model,
        config: {
          systemInstruction: buildCompuMobSystemInstruction(safeLocale),
        },
        history: parsed.history,
      });

      const response = await chat.sendMessage({
        message: parsed.latestUserMessage,
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response received from model.' });
        return;
      }

      res.json({ reply, model });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unexpected Gemini API error.';
      console.error('[/api/chat] Gemini error:', message);
      res.status(502).json({ error: message });
    }
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  httpServer.on('upgrade', (req, socket, head) => {
    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (requestUrl.pathname !== '/api/live-translate') {
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', async (clientWs: WebSocket, req: http.IncomingMessage) => {
    if (!process.env.GEMINI_API_KEY) {
      clientWs.send(
        JSON.stringify({
          error: 'Gemini API key is not configured on the server.',
        }),
      );
      clientWs.close();
      return;
    }

    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const rawTarget = requestUrl.searchParams.get('targetLang') || 'en';
    const rawVoice = requestUrl.searchParams.get('voice') || '';

    const targetLanguageCode = VALID_LOCALES.has(rawTarget) ? rawTarget : 'en';
    const voiceName = VALID_VOICES.has(rawVoice) ? rawVoice : '';

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let isClosing = false;

    const safeSend = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      const liveConfig: Record<string, unknown> = {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        translationConfig: {
          targetLanguageCode,
          echoTargetLanguage: false,
        },
      };

      if (voiceName) {
        liveConfig.speechConfig = {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        };
      }

      session = await liveAi.live.connect({
        model: 'gemini-4-live-translate',
        config: liveConfig,
        callbacks: {
          onmessage: (msg) => {
            const sc = msg.serverContent;
            if (!sc) return;

            if (sc.inputTranscription?.text) {
              safeSend({ inputTranscript: sc.inputTranscription.text });
            }
            if (sc.outputTranscription?.text) {
              safeSend({ outputTranscript: sc.outputTranscription.text });
            }
            if (sc.interrupted) {
              safeSend({ interrupted: true });
            }

            const parts = sc.modelTurn?.parts ?? [];
            for (const part of parts) {
              if (part.inlineData?.data) {
                safeSend({ audio: part.inlineData.data });
              }
            }

            if (sc.turnComplete) {
              safeSend({ turnComplete: true });
            }
          },
          onerror: (err) => {
            const message =
              err instanceof Error
                ? err.message
                : 'Live translation stream error.';
            console.error('[/api/live-translate] Gemini Live error:', message);
            safeSend({ error: message });
          },
          onclose: () => {
            if (!isClosing && clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });

      safeSend({ ready: true, targetLanguageCode, voiceName });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to start live translation session.';
      console.error('[/api/live-translate] connect error:', message);
      safeSend({ error: message });
      clientWs.close();
      return;
    }

    clientWs.on('message', (raw) => {
      if (!session || isClosing) return;
      try {
        const msg = JSON.parse(raw.toString()) as { audio?: string };
        if (typeof msg.audio === 'string' && msg.audio.length > 0) {
          session.sendRealtimeInput({
            audio: {
              data: msg.audio,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        }
      } catch {
        // Ignore malformed client frames
      }
    });

    const cleanup = () => {
      if (isClosing) return;
      isClosing = true;
      if (session) {
        try {
          session.close();
        } catch {
          // ignore close race
        }
        session = null;
      }
    };

    clientWs.on('close', cleanup);
    clientWs.on('error', cleanup);
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Compu Mob server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
