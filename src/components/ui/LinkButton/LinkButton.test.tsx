// @vitest-environment jsdom
// F-02 AC3, AC4, AC9, AC10 (LinkButton, D-36). next/link is replaced by a plain anchor marked
// data-next-link, so the test can tell which links go through the router.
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

type LinkType = ComponentProps<typeof LinkButton>["type"];

const VARIANTS = ["primary", "secondary", "compact", "link"] as const;

function linkFor(type: LinkType, href: string) {
  render(
    <LinkButton href={href} type={type} variant="primary">
      Go
    </LinkButton>,
  );
  return screen.getByRole("link", { name: "Go" });
}

describe("LinkButton type (D-36: the type prop decides)", () => {
  it.each(["/work/rover", "/", "#work", "/#work"])(
    "routes the page %s through next/link in the same tab",
    (href) => {
      const link = linkFor("page", href);
      expect(link).toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("download");
    },
  );

  it.each(["https://github.com/Blackpossum", "https://wa.me/6285117764122"])(
    "opens the external %s in a new tab as a plain anchor",
    (href) => {
      const link = linkFor("external", href);
      expect(link).not.toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    },
  );

  it.each(["/resume.pdf", "/files/deck.pptx", "/files/report.docx"])(
    "downloads %s in the same tab (D-31)",
    (href) => {
      const link = linkFor("download", href);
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
        type="download"
        variant="compact"
      >
        Résumé ↓
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "Résumé ↓" });
    expect(link).toHaveAttribute("download", "yosaphat-harwindra-cv.pdf");
  });

  it.each(["mailto:yosaphatharwindra@gmail.com", "tel:+6285117764122"])(
    "keeps the app link %s as a plain anchor in the same tab",
    (href) => {
      const link = linkFor("app", href);
      expect(link).not.toHaveAttribute("data-next-link");
      expect(link).toHaveAttribute("href", href);
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("download");
    },
  );

  it("adds a decorative external icon when withIcon is set", () => {
    render(
      <LinkButton
        href="https://github.com/Blackpossum"
        type="external"
        variant="secondary"
        withIcon
      >
        GitHub
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "GitHub" });
    const icon = link.querySelector("svg");
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveAttribute("data-ui", "external-icon");
  });

  it("renders no icon without withIcon", () => {
    const link = linkFor("external", "https://github.com/Blackpossum");
    expect(link.querySelector("svg")).toBeNull();
  });

  it.each(["page", "external", "download", "app"] as const)(
    "never renders a native type attribute for %s",
    (type) => {
      const link = linkFor(type, type === "page" ? "#work" : "/resume.pdf");
      expect(link).not.toHaveAttribute("type");
    },
  );
});

describe("LinkButton hooks and props", () => {
  it.each(VARIANTS)("marks the %s variant with data attributes", (variant) => {
    render(
      <LinkButton href="#work" type="page" variant={variant}>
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
        type="page"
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
      <LinkButton href="/resume.pdf" type="download" variant={variant}>
        Résumé ↓
      </LinkButton>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
