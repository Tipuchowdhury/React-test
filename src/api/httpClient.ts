export async function withDelay<T>(factory: () => T, delayMs = 700): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return factory();
}
