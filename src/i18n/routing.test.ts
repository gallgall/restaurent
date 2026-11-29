import { describe, expect, it } from "vitest";

import { routing } from "./routing";

describe("i18n routing", () => {
  it("uses de as the default and supports en/vi", () => {
    expect(routing.defaultLocale).toBe("de");
    expect(routing.locales).toEqual(["de", "en", "vi"]);
  });

  it("keeps German at / without browser-language redirects", () => {
    expect(routing.localeDetection).toBe(false);
    expect(routing.localePrefix).toBe("as-needed");
  });

  it("maps localized menu and visit paths", () => {
    expect(routing.pathnames["/speisekarte"]).toEqual({
      de: "/speisekarte",
      en: "/menu",
      vi: "/thuc-don",
    });
    expect(routing.pathnames["/besuch"]).toEqual({
      de: "/besuch",
      en: "/visit",
      vi: "/ghe-tham",
    });
  });
});
