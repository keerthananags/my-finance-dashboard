// Central LocalStorage helpers. NOTE: LocalStorage is NOT encrypted or secure storage.
export const KEYS = {
  expenses: "myfinance:expenses",
  owner: "myfinance:owner",
  session: "myfinance:session",
  theme: "myfinance:theme",
} as const;

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback; // missing or corrupted data
  }
}
export function write<T>(key: string, value: T): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota or private mode */ }
}
export function writeRequired<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error("Your browser could not save the account. Check that site storage is enabled and try again.");
  }
}
export function remove(key: string): void {
  try { localStorage.removeItem(key); sessionStorage.removeItem(key); } catch { /* ignore */ }
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Password security is unavailable here. Open the app on localhost or use an HTTPS address.");
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function createSalt(): string {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error("Secure password setup is unavailable in this browser. Use a current browser on localhost or HTTPS.");
  }
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
