import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const MIN_HUMAN_SUBMIT_MS = 1200;

const ipBuckets = new Map<string, number[]>();
const recentHashes = new Map<string, number>();

function stripControl(value: string): string {
  return value.replace(/[\r\n\t\x00-\x1f\x7f]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: express.Request): string {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  return ip.slice(0, 64);
}

function pruneMaps(now: number): void {
  for (const [key, timestamps] of ipBuckets.entries()) {
    const active = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
    if (active.length === 0) ipBuckets.delete(key);
    else ipBuckets.set(key, active);
  }
  for (const [hash, ts] of recentHashes.entries()) {
    if (now - ts >= DUPLICATE_WINDOW_MS) recentHashes.delete(hash);
  }
}

function createServerApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const now = Date.now();
    pruneMaps(now);

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot trap for automated spam bots
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
      res.status(200).json({
        ok: true,
        delivery: 'accepted',
        message: 'Thank you — your message has been received.',
      });
      return;
    }

    // Timing guard against instant scripted form posts
    if (typeof body.startedAt === 'number' && Number.isFinite(body.startedAt)) {
      const elapsed = now - body.startedAt;
      if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
        res.status(400).json({
          ok: false,
          error: 'Please take a moment to review your message before sending.',
        });
        return;
      }
    }

    // Strict per-IP sliding window rate limiter
    const ip = getClientIp(req);
    const hits = (ipBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    if (hits.length >= RATE_MAX_REQUESTS) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((RATE_WINDOW_MS - (now - hits[0])) / 1000)
      );
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes or email directly.',
      });
      return;
    }

    const name = typeof body.name === 'string' ? stripControl(body.name) : '';
    const email = typeof body.email === 'string' ? stripControl(body.email) : '';
    const subject = typeof body.subject === 'string' ? stripControl(body.subject) : '';
    const message =
      typeof body.message === 'string'
        ? body.message.replace(/\x00/g, '').trim()
        : '';

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2 || name.length > 80) {
      fieldErrors.name = 'Please enter your name (2–80 characters).';
    }
    if (
      email.length < 5 ||
      email.length > 120 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    ) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3 || subject.length > 120) {
      fieldErrors.subject = 'Please add a short subject (3–120 characters).';
    }
    if (message.length < 10 || message.length > 2500) {
      fieldErrors.message = 'Please write a message between 10 and 2,500 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    // Duplicate-submission protection (same sender + content within 2 minutes)
    const digest = crypto
      .createHash('sha256')
      .update(`${ip}|${email.toLowerCase()}|${subject}|${message}`)
      .digest('hex');
    if (recentHashes.has(digest)) {
      res.status(429).json({
        ok: false,
        error: 'This message was already submitted. Please avoid duplicate sends.',
      });
      return;
    }

    hits.push(now);
    ipBuckets.set(ip, hits);
    recentHashes.set(digest, now);

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'pvarjun527@gmail.com';
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

    if (!apiKey) {
      res.status(202).json({
        ok: true,
        delivery: 'fallback',
        message:
          'Message validated safely. Server email delivery is not configured yet in this environment, so you can send instantly via your mail app or copy the draft below.',
      });
      return;
    }

    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          html: [
            '<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.5;color:#0f172a;">',
            `<h2 style="margin:0 0 12px;">New Portfolio Inquiry</h2>`,
            `<p style="margin:4px 0;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>`,
            `<p style="margin:4px 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>`,
            `<div style="white-space:pre-wrap;padding:12px 14px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">${escapeHtml(message)}</div>`,
            '</div>',
          ].join(''),
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          error:
            'Could not deliver email right now. Please retry shortly or use the direct email link.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        delivery: 'sent',
        message: 'Your message has been delivered directly to Arjun’s inbox.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error:
          'Email service is temporarily unreachable. Please use the direct email link or copy your draft.',
      });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  return app;
}

async function start(): Promise<void> {
  const app = createServerApp();

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      plugins: [
        {
          name: 'disable-vite-client-ws',
          enforce: 'post',
          transform(code, id) {
            if (id.replace(/\\/g, '/').endsWith('/vite/dist/client/client.mjs')) {
              return code
                .replace(
                  'transport.connect(createHMRHandler(handleMessage));',
                  '/* HMR WebSocket disabled in middleware mode */'
                )
                .replace(
                  'throw new Error("send was called before connect");',
                  'return;'
                );
            }
          },
        },
      ],
      server: {
        middlewareMode: true,
        ws: false,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get(/^(?!\/api).*/, (_req, res) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

start().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
