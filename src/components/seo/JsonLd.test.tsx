import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { JsonLd, RestaurantJsonLd } from "./JsonLd";

describe("RestaurantJsonLd", () => {
  it("renders a Restaurant schema script", () => {
    const { container } = render(<RestaurantJsonLd locale="de" />);
    const script = container.querySelector(
      'script[type="application/ld+json"]',
    );

    expect(script).not.toBeNull();
    const data = JSON.parse(script?.innerHTML ?? "{}");
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("Restaurant");
    expect(data.servesCuisine).toContain("Sushi");
    expect(data.address.streetAddress).toBe("Lützner Str. 133");
  });

  it("renders arbitrary JSON-LD without allowing a script break-out", () => {
    const { container } = render(
      <JsonLd data={{ name: "</script><script>alert(1)</script>" }} />,
    );
    const script = container.querySelector(
      'script[type="application/ld+json"]',
    );

    expect(script?.innerHTML).not.toContain("</script>");
    expect(JSON.parse(script?.innerHTML ?? "{}").name).toContain(
      "</script><script>",
    );
  });
});
