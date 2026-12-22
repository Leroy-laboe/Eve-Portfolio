/** Messages exploitables depuis les rejets du SDK @emailjs/browser (chaînes, EmailJSResponseStatus, Error). */
export function formatEmailJsError(error: unknown): string {
  if (typeof error === "string" && error.trim()) {
    return error.trim();
  }
  if (error instanceof Error && error.message.trim()) {
    return error.message.trim();
  }
  if (typeof error === "object" && error !== null && "text" in error) {
    const raw = (error as { text?: unknown }).text;
    if (typeof raw === "string" && raw.trim()) {
      try {
        const parsed = JSON.parse(raw) as { message?: string; error?: string };
        if (typeof parsed.message === "string" && parsed.message.trim()) return parsed.message.trim();
        if (typeof parsed.error === "string" && parsed.error.trim()) return parsed.error.trim();
      } catch {
        /* corps non JSON */
      }
      return raw.trim();
    }
  }
  return "Something went wrong. Please try again.";
}
