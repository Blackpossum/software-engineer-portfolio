// F-02 AC3 and D-33: what a link does comes only from its href. LinkButton, NavLink (F-03)
// and TextLink (later) all use this one rule.
import { describe, expect, it } from "vitest";

import { linkKind } from "@/lib/link-kind";

describe("linkKind", () => {
  it.each([
    // Pages in this app: next/link.
    ["#work", "page"],
    ["/", "page"],
    ["/#work", "page"],
    ["/work/rover", "page"],
    ["/work/rover?ref=cv#impact", "page"],
    // Other websites: new tab.
    ["https://github.com/Blackpossum", "external"],
    // eslint-disable-next-line unicorn/prefer-https -- plain http is the case under test
    ["http://example.com", "external"],
    ["https://wa.me/6285117764122", "external"],
    ["HTTPS://EXAMPLE.COM", "external"],
    // Files on this site: download.
    ["/resume.pdf", "file"],
    ["/files/deck.pptx", "file"],
    ["/files/report.docx", "file"],
    ["/files/budget.xlsx", "file"],
    ["/files/report.pdf?v=2", "file"],
    ["/files/report.pdf#page=2", "file"],
    // Anything else the browser hands to another app: plain link.
    ["mailto:yosaphatharwindra@gmail.com", "other"],
    ["tel:+6285117764122", "other"],
    ["sms:+6285117764122", "other"],
    ["whatsapp://send?phone=6285117764122", "other"],
  ] as const)("treats %s as %s", (href, kind) => {
    expect(linkKind(href)).toBe(kind);
  });
});
