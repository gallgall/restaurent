export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "vf-theme";

type ThemeStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

export function readStoredTheme(storage?: Pick<ThemeStorage, "getItem"> | null): Theme {
  try {
    return storage?.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function writeStoredTheme(
  storage: Pick<ThemeStorage, "setItem">,
  theme: Theme,
): void {
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private windows and blocked storage must not break rendering.
  }
}

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}
