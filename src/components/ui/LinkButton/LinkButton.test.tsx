// @vitest-environment jsdom
// F-02 AC3, AC4, AC9, AC10 (LinkButton). next/link is replaced by a plain anchor marked data-next-link,
// so the test can tell which links go through the router.
import type { ComponentProps } from "react";

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { axeViolations } from "@/test/axe";

import { LinkButton } from "./LinkButton";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...rest
  }: ComponentProps<"a"> & { href: string }) => (
    <a data-next-link="" href={href} {...rest}>
      {children}
    </a>
  ),
}));

const VARIANTS = ["primary", "secondary", "nav"] as const;

function linkFor(href: string) {
  render(
    <LinkButton href={href} variant="primary">
      Go
    </LinkButton>,
  );
  return screen.getByRole("link", { name: "Go" });
}

describe("LinkButton link kind", () => {
  it.each(["/work/rover", "/", "#work", "/#work"])(
    "routes %s through next/link in the same tab",
    (href) => {
      const link = linkFor(href);
      expect(link).toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).not.toHaveAttribute("target");
    },
  );

  it.each([
    "https://github.com/Blackpossum",
    "https://example.com",
    "/resume.pdf",
  ])("opens %s in a new tab as a plain anchor", (href) => {
    const link = linkFor(href);
    expect(link).not.toHaveAttribute("data-next-link");
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps mailto links as a plain anchor in the same tab", () => {
    const link = linkFor("mailto:yosaphatharwindra@gmail.com");
    expect(link).not.toHaveAttribute("data-next-link");
    expect(link).not.toHaveAttribute("target");
  });
});

describe("LinkButton hooks and props", () => {
  it.each(VARIANTS)("marks the %s variant with data attributes", (variant) => {
    render(
      <LinkButton href="#work" variant={variant}>
        Label
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "Label" });
    expect(link).toHaveAttribute("data-ui", "link-button");
    expect(link).toHaveAttribute("data-variant", variant);
  });

  it("forwards native props and merges className", () => {
    render(
      <LinkButton
        aria-describedby="hint"
        className="extra"
        data-test="cta"
        href="#work"
        id="cta"
        variant="secondary"
      >
        Label
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "Label" });
    expect(link).toHaveAttribute("aria-describedby", "hint");
    expect(link).toHaveAttribute("data-test", "cta");
    expect(link).toHaveAttribute("id", "cta");
    expect(link).toHaveClass("extra");
    expect(link.classList.length).toBeGreaterThan(1);
  });

  it.each(VARIANTS)("has no axe violations as %s", async (variant) => {
    const { container } = render(
      <LinkButton href="/resume.pdf" variant={variant}>
        Résumé ↓
      </LinkButton>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
