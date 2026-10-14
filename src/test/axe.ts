// Runs axe on rendered component output (D-30) and returns one line per violation, so a
// test reads `expect(await axeViolations(container)).toEqual([])`. jsdom applies no CSS,
// so colour contrast is checked on real pages instead; "region" is off because a lone
// component has no landmarks.
import axe from "axe-core";

export async function axeViolations(container: Element): Promise<string[]> {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  return results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} (${violation.nodes.length} node(s))`,
  );
}
