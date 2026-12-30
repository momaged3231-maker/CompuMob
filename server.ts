import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'uploads');
const ADMIN_EMAILS = new Set([
  'alaa.radwan2006@gmail.com',
  'mohamed.maged.ali.salem@gmail.com',
]);
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB

interface FirebaseAppletConfig {
  apiKey?: string;
}

function loadFirebaseApiKey(): string {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(
        fs.readFileSync(configPath, 'utf8'),
      ) as FirebaseAppletConfig;
      if (parsed.apiKey) return parsed.apiKey;
    }
  } catch {
    // ignore missing config during early bootstrap
  }
  return '';
}

async function verifyAdminIdToken(
  idToken: string,
  apiKey: string,
): Promise<{ ok: boolean; uid?: string; email?: string }> {
  if (!idToken || !apiKey) return { ok: false };
  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      },
    );
    if (!resp.ok) return { ok: false };
    const payload = (await resp.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        emailVerified?: boolean;
      }>;
    };
    const user = payload.users?.[0];
    if (
      !user ||
      !user.emailVerified ||
      !user.email ||
      !ADMIN_EMAILS.has(user.email.toLowerCase())
    ) {
      return { ok: false };
    }
    return { ok: true, uid: user.localId, email: user.email };
  } catch {
    return { ok: false };
  }
}

function detectImageExtension(buffer: Buffer): '.jpg' | '.png' | '.webp' | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return '.jpg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return '.png';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return '.webp';
  }
  return null;
}

async function startServer() {
  const app = express();
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Serve admin-uploaded project & article images in both dev and prod
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      maxAge: '30d',
      fallthrough: false,
      setHeaders(res) {
        res.setHeader(
          'Cache-Control',
          'public, max-age=2592000, stale-while-revalidate=86400',
        );
      },
    }),
  );

  // Serve versioned camera, service, and brand images with immutable long-term caching
  const imagesDir = path.resolve(
    __dirname,
    IS_PROD ? 'dist/src/assets/images' : 'src/assets/images',
  );
  if (fs.existsSync(imagesDir)) {
    app.use(
      '/src/assets/images',
      express.static(imagesDir, {
        immutable: true,
        maxAge: '365d',
        setHeaders(res) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        },
      }),
    );
  }

  const brandAssetsDir = path.resolve(
    __dirname,
    IS_PROD ? 'dist/assets/aistudio' : 'public/assets/aistudio',
  );
  if (fs.existsSync(brandAssetsDir)) {
    app.use(
      '/assets/aistudio',
      express.static(brandAssetsDir, {
        immutable: true,
        maxAge: '365d',
        setHeaders(res) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        },
      }),
    );
  }

  // Authenticated Admin Image Upload endpoint (stores files on disk instead of bloating Firestore)
  app.post(
    '/api/upload-image',
    express.json({ limit: '6mb' }),
    async (req, res) => {
      try {
        const authHeader = req.headers.authorization || '';
        const token = authHeader.startsWith('Bearer ')
          ? authHeader.slice(7).trim()
          : '';
        const apiKey = loadFirebaseApiKey();
        const verified = await verifyAdminIdToken(token, apiKey);
        if (!verified.ok) {
          res.status(403).json({ error: 'Admin authentication required.' });
          return;
        }

        const dataUrl =
          typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
        const match = dataUrl.match(
          /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=\s]+)$/,
        );
        if (!match) {
          res.status(400).json({ error: 'Unsupported image format.' });
          return;
        }

        const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
        if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
          res.status(400).json({ error: 'Image exceeds 4MB limit.' });
          return;
        }

        const ext = detectImageExtension(buffer);
        if (!ext) {
          res.status(400).json({ error: 'Invalid image file signature.' });
          return;
        }

        const fileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
        const filePath = path.join(UPLOADS_DIR, fileName);
        fs.writeFileSync(filePath, buffer);

        res.status(201).json({
          url: `/uploads/${fileName}`,
          bytes: buffer.length,
        });
      } catch (err) {
        console.error('Upload image error:', err);
        res.status(500).json({ error: 'Failed to save uploaded image.' });
      }
    },
  );

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '30d',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html') || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (
            filePath.includes(`${path.sep}assets${path.sep}`) ||
            filePath.includes(`${path.sep}src${path.sep}assets${path.sep}`)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Compu Mob server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
