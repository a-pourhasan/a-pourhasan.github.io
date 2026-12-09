declare const process: {
  env: Record<string, string | undefined>;
};

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

interface OrderPayload {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
  sourceUrl?: string;
}

const ALLOWED_ORIGINS = new Set([
  'https://amirp-portfolio.web.app',
  'https://amirp-portfolio.firebaseapp.com',
  'https://a-pourhasan.github.io',
]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const originHeader = req.headers?.origin;
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  if (
    origin &&
    (ALLOWED_ORIGINS.has(origin) ||
      origin.endsWith('.vercel.app') ||
      origin.startsWith('http://localhost:') ||
      origin.startsWith('http://127.0.0.1:'))
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    res.status(500).json({ error: 'Telegram environment variables are not configured' });
    return;
  }

  let body: OrderPayload = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as OrderPayload;
    } catch {
      res.status(400).json({ error: 'Invalid JSON body' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as OrderPayload;
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const projectType = (body.projectType ?? 'General Inquiry').trim();
  const budget = (body.budget ?? 'Flexible').trim();
  const message = (body.message ?? '').trim();
  const originHeader = req.headers?.origin;
  const headerOrigin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  const sourceUrl = (headerOrigin || body.sourceUrl || 'Unknown').trim();

  if (!name || !email || !message) {
    res.status(400).json({ error: 'Missing required fields: name, email, message' });
    return;
  }

  const text = [
    '<b>🚀 New Project Order — Portfolio</b>',
    '',
    `<b>🌐 Source:</b> ${escapeHtml(sourceUrl)}`,
    `<b>👤 Name:</b> ${escapeHtml(name)}`,
    `<b>📧 Email:</b> ${escapeHtml(email)}`,
    `<b>🛠 Scope:</b> ${escapeHtml(projectType)}`,
    `<b>💰 Budget:</b> ${escapeHtml(budget)}`,
    '',
    '<b>📝 Project Brief:</b>',
    escapeHtml(message),
  ].join('\n');

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!tgRes.ok) {
      const errDetail = await tgRes.text();
      console.error('Telegram API error:', errDetail);
      res.status(502).json({ error: 'Failed to deliver Telegram message' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Telegram notification request failed:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
