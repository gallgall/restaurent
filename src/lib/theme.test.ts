import { describe, expect, it, vi } from "vitest";

import { readStoredTheme, writeStoredTheme } from "./theme";

describe("theme persistence", () => {
  it("defaults to dark when storage is empty", () => {
    expect(readStoredTheme({ getItem: () => null })).toBe("dark");
  });

  it("defaults to dark when storage throws", () => {
    expect(
      readStoredTheme({
        getItem: () => {
          throw new Error("blocked");
        },
      }),
    ).toBe("dark");
  });

  it("reads a stored light preference", () => {
    expect(readStoredTheme({ getItem: () => "light" })).toBe("light");
  });

  it("persists light", () => {
    const setItem = vi.fn();
    writeStoredTheme({ setItem }, "light");
    expect(setItem).toHaveBeenCalledWith("vf-theme", "light");
  });

  it("does not throw when persistence is blocked", () => {
    expect(() =>
      writeStoredTheme(
        {
          setItem: () => {
            throw new Error("blocked");
          },
        },
        "dark",
      ),
    ).not.toThrow();
  });
});
