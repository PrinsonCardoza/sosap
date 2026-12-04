/**
 * Backend contact submission adapter.
 * Configure VITE_CONTACT_API_URL in your environment to connect to an email API or backend service.
 */
export async function submitContactMessage(payload) {
  const endpoint = import.meta.env.VITE_CONTACT_API_URL?.trim();

  if (!endpoint) {
    return {
      ok: false,
      reason: 'not_configured',
      message:
        'Message could not be sent automatically because no backend email service (VITE_CONTACT_API_URL) is configured yet.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let serverMessage = 'Unable to send your message right now. Please try again shortly.';
      try {
        const data = await response.json();
        if (data?.message) serverMessage = data.message;
      } catch {
        // Ignore JSON parse errors on non-JSON error responses
      }
      return {
        ok: false,
        reason: 'server_error',
        message: serverMessage,
      };
    }

    return {
      ok: true,
      message: 'Thank you for reaching out. Your message has been sent to Saudi Oil Solutions.',
    };
  } catch {
    return {
      ok: false,
      reason: 'network_error',
      message: 'Network error while sending your message. Please check your connection and try again.',
    };
  }
}
