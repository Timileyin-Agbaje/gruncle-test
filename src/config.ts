export function port(env: Record<string, string | undefined>) {
  return parseInt(env.PORT.trim(), 10);
}
