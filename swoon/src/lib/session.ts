export interface Viewer {
  name: string;
  email: string;
}

export const SESSION_KEY = "swoon.viewer";
const CHANGE_EVENT = "swoon:viewer";

export function parseViewer(raw: string | null): Viewer | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    const { name, email } = value as Record<string, unknown>;
    return typeof name === "string" && name && typeof email === "string" ? { name, email } : null;
  } catch {
    return null;
  }
}

export function viewerFromEmail(email: string): Viewer {
  const local = email.split("@")[0] ?? "";
  const name = local.replace(/[._-]+/g, " ").trim() || "Viewer";
  return { name: name.charAt(0).toUpperCase() + name.slice(1), email };
}

export function readSession(): string | null {
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function writeSession(viewer: Viewer | null): void {
  try {
    if (viewer) window.localStorage.setItem(SESSION_KEY, JSON.stringify(viewer));
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeSession(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === SESSION_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
