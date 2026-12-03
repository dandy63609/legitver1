import type { ChoiceLetter, Locale, QuizDraft } from "@/types/legit";

const LOCALE_KEY = "legit.v1.locale";
const DRAFT_PREFIX = "legit.v1.quizDraft.";

const memoryStore = new Map<string, string>();
let storageRestricted = false;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function isStorageRestricted(): boolean {
  return storageRestricted;
}

export function safeGetItem(key: string): string | null {
  if (!isBrowser()) return memoryStore.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    storageRestricted = true;
    return memoryStore.get(key) ?? null;
  }
}

export function safeSetItem(key: string, value: string): void {
  memoryStore.set(key, value);
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    storageRestricted = true;
  }
}

export function safeRemoveItem(key: string): void {
  memoryStore.delete(key);
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    storageRestricted = true;
  }
}

export function safeReadJson<T>(key: string, fallback: T): T {
  const raw = safeGetItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJson<T>(key: string, value: T): void {
  try {
    safeSetItem(key, JSON.stringify(value));
  } catch {
    storageRestricted = true;
  }
}

export function loadLocale(): Locale {
  const raw = safeGetItem(LOCALE_KEY);
  return raw === "en" ? "en" : "id";
}

export function saveLocale(locale: Locale): void {
  safeSetItem(LOCALE_KEY, locale);
}

export function loadQuizDraft(userId: string): QuizDraft | null {
  if (!userId) return null;
  const parsed = safeReadJson<QuizDraft | null>(`${DRAFT_PREFIX}${userId}`, null);
  if (!parsed || typeof parsed !== "object" || !parsed.answers) return null;
  const cleanAnswers: Record<number, ChoiceLetter> = {};
  for (const [k, v] of Object.entries(parsed.answers)) {
    const idx = Number(k);
    if (
      Number.isInteger(idx) &&
      idx >= 0 &&
      idx < 45 &&
      (v === "A" || v === "B" || v === "C" || v === "D")
    ) {
      cleanAnswers[idx] = v;
    }
  }
  return {
    answers: cleanAnswers,
    position: Math.max(0, Math.min(44, Number(parsed.position) || 0)),
    updatedAt: parsed.updatedAt || new Date().toISOString(),
  };
}

export function saveQuizDraft(userId: string, draft: QuizDraft): void {
  if (!userId) return;
  safeWriteJson(`${DRAFT_PREFIX}${userId}`, draft);
}

export function clearQuizDraft(userId: string): void {
  if (!userId) return;
  safeRemoveItem(`${DRAFT_PREFIX}${userId}`);
}

export function getLocalDateString(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function isDeadlineClosed(
  deadline: string,
  todayStr: string | null
): boolean {
  if (!deadline || !todayStr) return false;
  return deadline < todayStr;
}
