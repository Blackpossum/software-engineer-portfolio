// @vitest-environment jsdom
// F-02 AC8, AC9, AC10.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { axeViolations } from "@/test/axe";

import { Card } from "./Card";

const SIZES = ["sm", "md", "lg", "xl", "media"] as const;

function card() {
  const root = screen.getByText("Body").closest("[data-ui='card']");
  expect(root).not.toBeNull();
  return root as HTMLElement;
}

describe("Card", () => {
  it.each(SIZES)("marks size %s", (size) => {
    render(<Card size={size}>Body</Card>);
    expect(card()).toHaveAttribute("data-size", size);
  });

  it("renders a div by default", () => {
    render(<Card size="md">Body</Card>);
    expect(card().tagName).toBe("DIV");
  });

  it("renders the element given in as", () => {
    render(
      <Card as="article" size="xl">
        Body
      </Card>,
    );
    expect(card().tagName).toBe("ARTICLE");
  });

  it("renders as a list item inside a list", () => {
    render(
      <ul>
        <Card as="li" size="md">
          Body
        </Card>
      </ul>,
    );
    expect(card().tagName).toBe("LI");
  });

  it("forwards native props and merges className", () => {
    render(
      <Card aria-label="Stat" className="extra" data-test="card" size="md">
        Body
      </Card>,
    );
    expect(card()).toHaveAttribute("aria-label", "Stat");
    expect(card()).toHaveAttribute("data-test", "card");
    expect(card()).toHaveClass("extra");
    expect(card().classList.length).toBeGreaterThan(1);
  });

  it("has no axe violations in every size and element", async () => {
    const { container } = render(
      <div>
        {SIZES.map((size) => (
          <Card key={size} size={size}>
            {size}
          </Card>
        ))}
        <Card as="article" size="xl">
          Article
        </Card>
        <ul>
          <Card as="li" size="md">
            Item
          </Card>
        </ul>
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
