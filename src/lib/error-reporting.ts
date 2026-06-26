export function reportSystemError(error: unknown, context: Record<string, unknown> = {}) {
  console.error("[System Error] Logged:", error, context);
}
