// F-02 AC2 and AC11. Colours come only from tokens.css (D-17). site.css and motion.css
// are ported from the kit, not hand-written component CSS, so they are exempt (D-45).
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SRC = path.resolve(import.meta.dirname, "..");
const EXEMPT = new Set([
  "styles/motion.css",
  "styles/site.css",
  "styles/tokens.css",
]);
const RAW_COLOUR = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(/i;

function cssFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return cssFiles(full);
    }
    return entry.name.endsWith(".css") ? [full] : [];
  });
}

// Declaration values only, so id selectors such as #work never count as colours.
function rawColours(css: string): string[] {
  const withoutComments = css.replaceAll(/\/\*[\s\S]*?\*\//g, "");
  return withoutComments
    .split(/[{};]/)
    .map((chunk) => chunk.trim())
    .filter((chunk) => {
      const colon = chunk.indexOf(":");
      return colon > 0 && RAW_COLOUR.test(chunk.slice(colon + 1));
    });
}

describe("styles", () => {
  it("use token variables instead of raw colours", () => {
    const offenders = cssFiles(SRC)
      .map((file) => path.relative(SRC, file))
      .filter((file) => !EXEMPT.has(file))
      .flatMap((file) =>
        rawColours(readFileSync(path.join(SRC, file), "utf8")).map(
          (declaration) => `${file}: ${declaration.trim()}`,
        ),
      );
    expect(offenders).toEqual([]);
  });

  it("flag a raw colour when one is present", () => {
    expect(rawColours(".a { color: #ccff33; }")).toHaveLength(1);
    expect(
      rawColours(".a { box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.22); }"),
    ).toHaveLength(1);
    expect(rawColours("#work { color: var(--accent); }")).toEqual([]);
  });

  it("give keyboard focus a visible accent ring", () => {
    const globals = readFileSync(path.join(SRC, "app/globals.css"), "utf8");
    const rule = /:focus-visible[^{]*\{([^}]*)\}/.exec(globals);
    expect(rule, "globals.css needs a :focus-visible rule").not.toBeNull();
    expect(rule?.[1]).toMatch(/outline[^;]*var\(--accent\)/);
  });
});
