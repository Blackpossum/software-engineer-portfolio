# F-02 Tokens, fonts, base reset and shared UI

**Status:** Approved by Erwin (14 Oct 2026); Button renamed to LinkButton, `nav` to `compact`, behaviour from an explicit `type` prop (D-42) and a `link` variant (Erwin, 19 Oct) · **Stage:** 1 · **Size:** M · **Stories:** US-04, US-06 · **Branch:** `feat/F-02-tokens-shared-ui`

**0. Concepts box**

- **CSS Modules:** a `LinkButton.module.css` file is scoped to its component; class names are hashed at build time, so `.primary` in two modules never collide. You import the file as an object: `styles.primary`. Bundled docs: `node_modules/next/dist/docs/01-app/01-getting-started/11-css.md`
- **`next/font` with `variable`:** the font is self-hosted at build time and exposed as a CSS variable (`--font--sans`) on `<html>`, so CSS uses `var(--font--sans)` and never names the font file. Already wired in `layout.tsx`; F-02 proves it applies. `node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md`
- **`next/link`:** renders an `<a>` and prefetches internal routes before the click. Use it for internal pages only; external URLs, `mailto:` and files such as `/resume.pdf` stay a plain `<a>`. `node_modules/next/dist/docs/01-app/03-api-reference/02-components/link.md`
- **React Testing Library (D-36):** renders a component into a fake DOM (jsdom) and queries it the way a user would: by role, label and text, not by class name. https://testing-library.com/docs/react-testing-library/intro
- **`:focus-visible`:** shows the focus ring for keyboard users only, not on mouse click. One global rule gives every link and button a visible ring (US-06). https://developer.mozilla.org/docs/Web/CSS/:focus-visible
- **Forwarding native props:** a shared component accepts the native props of its element (`ComponentProps<"a">`) and spreads the rest (`...rest`), so callers can pass `aria-*`, `data-*` or `className` without the component listing each one.
- **`data-*` hooks (D-18):** each shared component renders a stable `data-ui` attribute (plus `data-variant` or `data-size`). Motion code in F-09 and later targets those, because CSS Modules hash the class names.

Why it matters: these six components appear in every section of the home page and the case template. Getting their API right now means F-04 to F-07 are composition, not restyling.

**1. Goal.** The design tokens, fonts and base reset apply site-wide, and six shared components (LinkButton, Chip, Eyebrow, SectionHead, StatusPill, Card) match the Webflow classes they replace. Each is a Server Component with its own CSS Module, uses tokens only, forwards native props, and is unit-tested in CI (D-36). No section is built yet.

**2. Acceptance criteria**

1. Given the home page, when it loads, then `:root` exposes every colour token in design.md section 7 with the documented value, and the body text renders in Inter (`next/font`), with JetBrains Mono available through `--font--mono`.
2. Given any CSS file under `src/` except `src/styles/tokens.css` and the reference `src/styles/site.css`, when the style check runs, then it contains no raw colour (hex, `rgb()`, `rgba()`, `hsl()`) (D-17).
3. Given a LinkButton, when it renders, then what it does comes only from its required `type` prop (D-42): `page` renders `next/link` in the same tab; `external` is a plain `<a>` that opens a new tab with `rel="noopener noreferrer"` (design.md section 6, rule 7); `download` is a plain `<a download>` in the same tab, and a file name passed through the native `download` prop is kept (D-37); `app` (`mailto:`, `tel:`) is a plain `<a>` in the same tab. The element never gets a native `type` attribute.
4. Given a LinkButton, when it renders, then it carries `data-ui="link-button"` and `data-variant` set to `primary`, `secondary`, `compact` or `link`.
5. Given a Chip, when it renders, then it carries `data-ui="chip"`, `data-tone` (`default` or `accent`) and `data-size` (`default` or `small`), defaulting to `default`.
6. Given a SectionHead, when it renders, then it shows an Eyebrow and a real `<h2>` with the heading; with `meta`, it also shows the meta text and `data-layout="row"`.
7. Given a StatusPill, when it renders, then the text is readable and the dot is hidden from assistive tech (`aria-hidden`).
8. Given a Card with `size` `sm`, `md`, `lg`, `xl` or `media`, when it renders, then it carries `data-ui="card"` and `data-size`, and renders as the element in `as` (default `div`).
9. Given any shared component, when it renders with extra props (`className`, `aria-*`, `data-*`, `id`), then they reach the root element, and `className` merges with the component's own class instead of replacing it.
10. Given every component in every variant, when axe runs on the rendered output, then there are 0 violations.
11. Given the global styles, when a keyboard user focuses a link or button, then a visible `--accent` ring appears through `:focus-visible` (checked in the browser once Nav links exist in F-03; F-02 checks the rule exists).

Visual parity (hover colours, full-width buttons at 479 px or less, no overflow at 390 px) is checked on real pages from F-03 onward, with the reference screenshots (D-36: Playwright once a component is on a page).

**3. API contract** (all Server Components in `src/components/ui/`, one folder each with `Name.tsx`, `Name.module.css` and `Name.test.tsx`)

_Amended 29 Dec 2026: `SectionHead` and `Eyebrow` have no `Name.module.css`. They keep the global `site.css` classes, because the shipped motion layer selects `.eyebrow`, `.heading-l` and `.section-meta` by name (D-46). `SectionHead`'s `meta` takes a `ReactNode`: a string renders as the mono meta line, an element (the skills legend, the GitHub link) renders as given._

| Component     | Props (plus forwarded native props)                                                                                                                                                                        | Renders                                                  | Ports                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `LinkButton`  | `href: string`, `type: "page" \| "external" \| "download" \| "app"`, `variant: "primary" \| "secondary" \| "compact" \| "link"`, `withIcon?: boolean` (external only: adds the ↗ ExternalIcon), `children` | `next/link` or `<a>` (see AC3), `data-ui="link-button"`  | `.btn-primary`, `.btn-secondary`, `.btn-nav` (as `compact`), `.contact-email` (as `link`) |
| `Chip`        | `tone?: "default" \| "accent"`, `size?: "default" \| "small"`, `children`                                                                                                                                  | `<span data-ui="chip">`                                  | `.chip`, `.chip-accent`, `.chip-sm`                                                       |
| `Eyebrow`     | `children`                                                                                                                                                                                                 | `<p data-ui="eyebrow">`                                  | `.eyebrow`                                                                                |
| `SectionHead` | `eyebrow: string`, `heading: string`, `meta?: string`                                                                                                                                                      | `<div data-ui="section-head">` with Eyebrow and `<h2>`   | `.section-head`, `.section-head-row`, `.section-meta`, `.heading-l`                       |
| `StatusPill`  | `children`                                                                                                                                                                                                 | `<span data-ui="status-pill">` with an `aria-hidden` dot | `.status-pill`, `.status-dot`                                                             |
| `Card`        | `size: "sm" \| "md" \| "lg" \| "xl" \| "media"`, `as?: "div" \| "article" \| "li"`, `children`                                                                                                             | `<div data-ui="card">` (or `as`)                         | Shared surface of the six card classes, with the sizes below                              |

Card sizes, taken from `site.css` (all share `--bg--surface`, a 1 px `--bg--raised` border):

| `size`  | Radius | Padding                                                        | 767 px or less | Webflow source             |
| ------- | ------ | -------------------------------------------------------------- | -------------- | -------------------------- |
| `sm`    | 18 px  | 24 px 22 px                                                    | same           | `.milestone-card`          |
| `md`    | 18 px  | 28 px                                                          | same           | `.stat-card`, `.repo-card` |
| `lg`    | 20 px  | 32 px                                                          | 26 px 24 px    | `.skill-card`              |
| `xl`    | 24 px  | 32 px                                                          | 24 px 22 px    | `.contact-card`            |
| `media` | 22 px  | none (the visual fills the top; the body sets its own padding) | same           | `.work-card`               |

Props carry content as plain strings; components never import JSON (content stays in the sections, D-13). Content types come in with `import type` only (D-27).

**4. Data changes.** None. Global CSS and test tooling only:

- `src/app/globals.css`: add the global `:focus-visible` ring (2 px `--accent` outline, 3 px offset).
- `src/styles/tokens.css`: no value changes (already matches the kit).
- Dev dependencies: `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `axe-core`. Component tests opt into jsdom; the content test stays in Node.

**5. Frontend states**

| Component   | States                                                                                                                                                                                                                                                               |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LinkButton  | Default, hover (primary: `--accent--hover` fill; secondary and compact: accent border and text; link: text turns accent), focus-visible ring, pressed (no extra style in Webflow). Full width at 479 px or less (primary, secondary). Magnetic and roll come in F-16 |
| Chip        | Default, accent, small; staggered reveal comes in F-09 via `data-ui="chip"`                                                                                                                                                                                          |
| Eyebrow     | Static; reveal in F-09                                                                                                                                                                                                                                               |
| SectionHead | Stacked; row layout with `meta`, stacking again at 767 px or less                                                                                                                                                                                                    |
| StatusPill  | Dot with the `--success` glow, written as `color-mix(in srgb, var(--success) 22%, transparent)` instead of the raw `rgba()` in `site.css`                                                                                                                            |
| Card        | Five sizes as above; hover glow and tilt come in F-16                                                                                                                                                                                                                |

Reduced motion: nothing animates in F-02, so there is nothing to gate yet.

**6. Edge cases**

- LinkButton links in the content and their `type`: `#work` and `/#work` (`page`), `/resume.pdf` (`download`, D-37), `mailto:` (`app`), `https://...` (`external`). The JSON gets a `type` field per link in the feature that first renders it (D-42). `/work/...` will move to `TransitionLink` in F-10, which wraps `next/link`.
- `type` and `href` can disagree (`type="page"` with a `mailto:` href). The component trusts `type`; the content schema rule added with each `type` field is the guard. A `download` link never reaches `next/link`, so `/resume.pdf` is never prefetched as a page.
- The résumé downloads, as on the live Webflow site (its link is a Google Drive `export=download` URL). The kit snapshot's `target="_blank"` was not the live behaviour (D-37). Case study PDFs are Google Drive `https` links and still open in a new tab.
- `site.css` uses longhand borders and radii (Webflow export). Shorthand is fine in the modules; the computed values must match.
- `.status-dot` has a raw `rgba()` glow: use `color-mix()` with the token (AC2).
- `variant` describes only how a LinkButton looks: `primary` (lime fill), `secondary` (outlined) and `compact` (the smaller outlined style, `.btn-nav` in Webflow). What a link does comes only from `href` (AC3), so the two props can never disagree (Erwin and Claude Code, 14 Oct). `nav` was renamed to `compact` because it named a place, not a look.
- `withIcon` adds the decorative ↗ `ExternalIcon` after the label of an `external` link, so the link's accessible name stays the label. Other types ignore it. Icons follow D-43: the lucide "square arrow out up right" `.svg` file sits in `src/components/ui/Icons/` and is imported as a React component through SVGR, wrapped by `CreateIcon` (`Icons/Icon.tsx`), which renders it `aria-hidden` with `data-ui="external-icon"` and keeps the icon's own stroke (no forced `fill`) (Erwin, 19 Oct).
- `link` is the large text-style look of the contact email (`.contact-email`): 30 px text with a 3 px `--accent` bottom border, 22 px at 767 px or less and 19 px at 479 px or less, `word-break: break-all` so a long address never overflows. The name follows the common `variant="link"` convention for a button-family element that looks like a text link (Erwin, 19 Oct). F-18's copy-to-clipboard wraps this LinkButton in a client component and passes `onClick` through.
- LinkButton is named for what it is: a link styled as a button. Every "button" in the current content navigates (a page, an anchor, a file or `mailto:`), so it renders `<a>`. A `<button>` is not needed until F-03's menu toggle, which has its own styles (`.nav-toggle`).
- jsdom does not apply CSS Module styles or compute layout, so unit tests assert structure, attributes and accessibility, never colours or sizes.

**7. Test plan** (tests first, Claude Code)

| Test                                                                                                                                                                                                                                  | Criteria            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `e2e/tokens.spec.ts` on `/`: computed `:root` variables equal design.md values; body `font-family` resolves to the `next/font` Inter family and `document.fonts` reports it loaded                                                    | AC1                 |
| `src/styles/no-raw-colours.test.ts` (Vitest, Node): scans CSS under `src/` except `tokens.css` and `site.css` for hex, `rgb`, `rgba`, `hsl`                                                                                           | AC2                 |
| `src/styles/focus-ring.test.ts` (Vitest, Node): `globals.css` has a `:focus-visible` rule using `--accent`                                                                                                                            | AC11                |
| `LinkButton.test.tsx`: element, `target`, `rel` and `download` per `type` (page, external, download, app), caller's download name, no native `type` attribute, `data-ui` and `data-variant`, forwarded props, merged `className`, axe | AC3, AC4, AC9, AC10 |
| `Chip.test.tsx`, `Eyebrow.test.tsx`, `SectionHead.test.tsx`, `StatusPill.test.tsx`, `Card.test.tsx`: attributes and defaults, `<h2>` and row layout, `aria-hidden` dot, `as` element, forwarded props, axe                            | AC5 to AC10         |

**8. Task breakdown (one commit each)**

1. `docs: add F-02 spec and D-36` (Claude Code)
2. `test: add component test setup and failing F-02 tests` (Claude Code)
3. `style: add global focus-visible ring` (Claude Code, base CSS)
4. `feat(ui): add LinkButton` (Erwin; rung 4 pair assist requested 19 Oct, logged in progress.md)
5. `feat(ui): add Chip` (Erwin)
6. `feat(ui): add Eyebrow and SectionHead` (Erwin)
7. `feat(ui): add StatusPill` (Erwin)
8. `feat(ui): add Card` (Erwin)
9. Review each commit; teach-back in the PR (Erwin), 2 questions (Claude Code), including the 2 carried over from F-01

**9. Out of scope.** Container, Nav and Footer (F-03); any section (F-04 onwards); motion of any kind (F-09 onwards); `TransitionLink` (F-10); magnetic and roll buttons, card hover effects (F-16); browser checks of hover, focus and responsive styles (from F-03, on real pages).

**10. Decisions referenced.** D-06, D-07, D-13, D-17, D-18, D-20, D-27, D-36, D-37, D-42.
