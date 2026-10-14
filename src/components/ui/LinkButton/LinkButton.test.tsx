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

const VARIANTS = ["primary", "secondary", "compact"] as const;

function linkFor(href: string) {
  render(
    <LinkButton href={href} id="link-button" variant="primary">
      Go
    </LinkButton>,
  );
  return screen.getByRole("link", { name: "Go" });
}

describe("LinkButton link kind (D-32: explicit props decide)", () => {
  it.each(["/work/rover", "/", "#work", "/#work"])(
    "routes %s through next/link in the same tab",
    (href) => {
      const link = linkFor(href);
      expect(link).toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).not.toHaveAttribute("target");
    },
  );

  it("opens an externalLink in a new tab as a plain anchor", () => {
    render(
      <LinkButton
        externalLink
        href="https://github.com/Blackpossum"
        variant="secondary"
      >
        GitHub
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "GitHub" });
    expect(link).not.toHaveAttribute("data-next-link");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).not.toHaveAttribute("externalLink");
    expect(link).not.toHaveAttribute("externallink");
  });

  it("leaves an absolute URL without externalLink to next/link", () => {
    const link = linkFor("https://github.com/Blackpossum");
    expect(link).toHaveAttribute("data-next-link");
    expect(link).not.toHaveAttribute("target");
  });

  it.each(["/resume.pdf", "/files/deck.pptx", "/files/report.docx"])(
    "downloads %s in the same tab when download is set (D-31)",
    (href) => {
      render(
        <LinkButton download href={href} variant="compact">
          File
        </LinkButton>,
      );
      const link = screen.getByRole("link", { name: "File" });
      expect(link).not.toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("download");
      expect(link).not.toHaveAttribute("target");
    },
  );

  it("keeps a download file name passed by the caller", () => {
    render(
      <LinkButton
        download="yosaphat-harwindra-cv.pdf"
        href="/resume.pdf"
        variant="compact"
      >
        Résumé ↓
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "Résumé ↓" });
    expect(link).toHaveAttribute("download", "yosaphat-harwindra-cv.pdf");
  });

  it("hands mailto to next/link, which leaves it to the browser, in the same tab", () => {
    const link = linkFor("mailto:yosaphatharwindra@gmail.com");
    expect(link).toHaveAttribute("href", "mailto:yosaphatharwindra@gmail.com");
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
      <LinkButton download href="/resume.pdf" variant={variant}>
        Résumé ↓
      </LinkButton>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
