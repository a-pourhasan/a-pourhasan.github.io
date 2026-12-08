import type { ContactMessagePayload } from './firebase';

const TELEGRAM_ENDPOINT =
  import.meta.env.VITE_TELEGRAM_NOTIFY_URL || '/api/notify-telegram';

export async function notifyTelegramOrder(payload: ContactMessagePayload): Promise<void> {
  const response = await fetch(TELEGRAM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      projectType: payload.projectType || 'General Inquiry',
      budget: payload.budget || 'Flexible',
      message: payload.message.trim(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Telegram webhook responded with status ${response.status}`);
  }
}
