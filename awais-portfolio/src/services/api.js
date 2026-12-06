
const DEFAULT_BASE = 'http://127.0.0.1:8000';
const DEFAULT_TIMEOUT_MS = 60000;

export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL;

  return (configured || DEFAULT_BASE).replace(/\/+$/, '');
}

// Check FastAPI health
export async function checkBackendHealth({ timeout = 10000 } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${getApiBaseUrl()}/health`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      }
    );

    if (!response.ok) return false;

    const data = await response.json();
    return data.status === 'ok';

  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;

  } finally {
    clearTimeout(timeoutId);
  }
}

// Send message to FastAPI / Gemini
export async function sendChatMessage(
  message,
  { timeout = DEFAULT_TIMEOUT_MS } = {}
) {
  if (!message || typeof message !== 'string' || !message.trim()) {
    throw new Error('Message cannot be empty.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${getApiBaseUrl()}/chat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: message.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || `Backend returned status ${response.status}`
      );
    }

    if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
      throw new Error('Invalid AI response received from backend.');
    }

    return data.reply.trim();

  } catch (error) {
    console.error('AI Chat API Error:', error);

    if (error.name === 'AbortError') {
      throw new Error(
        'The AI request timed out. Please try again.'
      );
    }

    throw error;

  } finally {
    clearTimeout(timeoutId);
  }
}
