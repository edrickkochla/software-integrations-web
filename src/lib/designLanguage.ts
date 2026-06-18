import { defaultStyleId, designStyles } from "../showcase/themes";

export type DesignLanguageId = (typeof designStyles)[number]["id"];

export const designStorageKey = "si-design-language";

export function isDesignLanguageId(value: string | null): value is DesignLanguageId {
  return designStyles.some((style) => style.id === value);
}

export function getInitialDesignLanguage(): DesignLanguageId {
  if (typeof document !== "undefined") {
    const current = document.documentElement.dataset.design ?? null;
    if (isDesignLanguageId(current)) return current;
  }

  if (typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(designStorageKey);
      if (isDesignLanguageId(stored)) return stored;
    } catch {
      // Ignore storage failures; the default language is still usable.
    }
  }

  return defaultStyleId;
}

export function applyDesignLanguage(id: DesignLanguageId) {
  document.documentElement.dataset.design = id;

  try {
    window.localStorage.setItem(designStorageKey, id);
  } catch {
    // Keep the language active for this session even when storage is unavailable.
  }

  window.dispatchEvent(new CustomEvent("design-language-change", { detail: id }));
}
