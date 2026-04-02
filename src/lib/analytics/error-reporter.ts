export function reportError(error: Error, context?: { page?: string; userId?: string }) {
  // Log to console in development
  console.error('Sabi24 App Error:', error);

  if (typeof window === 'undefined') return;

  // Send to Error API
  try {
    fetch('/api/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: error.message,
        stack: error.stack?.substring(0, 500),
        page: context?.page || window.location.pathname,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch {
    // Silently fail to avoid loops
  }
}

// Global window event listeners
if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    reportError(new Error(event.message), { page: window.location.pathname });
  });

  window.addEventListener('unhandledrejection', (event) => {
    reportError(new Error(String(event.reason)), { page: window.location.pathname });
  });
}
