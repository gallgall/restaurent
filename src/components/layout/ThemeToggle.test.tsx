import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = "dark";
    window.localStorage.clear();
  });

  afterEach(() => {
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = "";
  });

  it("switches to light, persists it, and exposes pressed state", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button");

    await userEvent.setup().click(button);

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem("vf-theme")).toBe("light");
    await waitFor(() => expect(button).toHaveAttribute("aria-pressed", "true"));
  });
});
