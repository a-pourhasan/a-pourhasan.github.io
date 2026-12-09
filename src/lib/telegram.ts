import type { ContactMessagePayload } from './firebase';

const VERCEL_NOTIFY_URL = 'https://amirp-portfolio.vercel.app/api/notify-telegram';

function getTelegramEndpoint(): string {
  if (import.meta.env.VITE_TELEGRAM_NOTIFY_URL) {
    return import.meta.env.VITE_TELEGRAM_NOTIFY_URL;
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (
      host.endsWith('.vercel.app') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    ) {
      return '/api/notify-telegram';
    }
  }
  return VERCEL_NOTIFY_URL;
}

export async function notifyTelegramOrder(payload: ContactMessagePayload): Promise<void> {
  const endpoint = getTelegramEndpoint();
  const sourceUrl =
    payload.sourceUrl ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      projectType: payload.projectType || 'General Inquiry',
      budget: payload.budget || 'Flexible',
      message: payload.message.trim(),
      sourceUrl,
    }),
  });

  if (!response.ok) {
    throw new Error(`Telegram webhook responded with status ${response.status}`);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Telegram webhook returned non-JSON response');
  }

  const data = (await response.json()) as { ok?: boolean };
  if (!data.ok) {
    throw new Error('Telegram webhook did not confirm delivery');
  }
}
