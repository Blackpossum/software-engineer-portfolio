// F-02 AC1: the colour tokens and next/font fonts apply on a real page.
import { expect, test } from "@playwright/test";

// design.md section 7.
const TOKENS = {
  "--accent": "#ccff33",
  "--accent--hover": "#d4ff66",
  "--bg--base": "#000000",
  "--bg--raised": "#1a1a1a",
  "--bg--surface": "#0a0a0a",
  "--border": "#2e2e2e",
  "--error": "#f87171",
  "--info": "#38bdf8",
  "--success": "#22c55e",
  "--text--muted": "#a1a1a1",
  "--text--primary": "#ededed",
  "--text--secondary": "#d4d4d4",
};

// The CSS minifier may shorten hex values (#ccff33 to #cf3), so compare the colour the
// browser computes for each token, not the raw string.
function rgb(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((index) =>
    Number.parseInt(hex.slice(index, index + 2), 16),
  );
  return `rgb(${r}, ${g}, ${b})`;
}

test("root exposes every colour token with its design value", async ({
  page,
}) => {
  await page.goto("/");
  const actual = await page.evaluate((names) => {
    const probe = document.createElement("div");
    document.body.append(probe);
    const colours = names.map((name) => {
      probe.style.color = `var(${name})`;
      return [name, getComputedStyle(probe).color];
    });
    probe.remove();
    return Object.fromEntries(colours);
  }, Object.keys(TOKENS));
  const expected = Object.fromEntries(
    Object.entries(TOKENS).map(([name, hex]) => [name, rgb(hex)]),
  );
  expect(actual).toEqual(expected);
});

test("body text renders in Inter and the mono variable is JetBrains Mono", async ({
  page,
}) => {
  await page.goto("/");
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    const bodyFamily = getComputedStyle(document.body).fontFamily;
    const first = bodyFamily.split(",", 1)[0].trim();
    return {
      bodyFamily,
      firstLoaded: document.fonts.check(`16px ${first}`),
      mono: getComputedStyle(document.documentElement).getPropertyValue(
        "--font--mono",
      ),
    };
  });
  expect(fonts.bodyFamily).toMatch(/inter/i);
  expect(fonts.firstLoaded).toBe(true);
  expect(fonts.mono).toMatch(/jetbrains/i);
});
