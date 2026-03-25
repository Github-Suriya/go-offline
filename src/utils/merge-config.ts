export function mergeDefined<T extends Record<string, unknown>>(base: T, patch: Partial<T>): T {
  const next = { ...base };

  for (const [key, value] of Object.entries(patch)) {
    if (value !== undefined) {
      (next as Record<string, unknown>)[key] = value;
    }
  }

  return next;
}
