# Progress

**v1 shipped on 17 Nov 2026 (D-30):** all 7 routes and the full motion layer. Next: visual sign-off per route against the Webflow site, then the metrics below.

Production (D-08): https://software-engineer-portfolio-lovat.vercel.app (`software-engineer-portfolio.vercel.app` belongs to someone else). Previews stay behind Vercel login.

The original timebox (D-09) is superseded by D-30.

`feat/F-02-tokens-shared-ui` continues the archived from-scratch line (D-30): it adds the shared UI component library of F-02 (CSS Modules, `data-*` hooks) on top of the F-01 foundation.

## Stages

| Stage                                         | Features     | Days     | State       |
| --------------------------------------------- | ------------ | -------- | ----------- |
| 1 Foundation                                  | F-01 to F-03 | 1 to 2   | Done        |
| 2 Static parity                               | F-04 to F-08 | 3 to 5   | Done        |
| 3 Motion foundation and navigation (v1 ships) | F-09, F-10   | 6 to 7   | Done        |
| 4 Signature effects                           | F-11 to F-15 | 8 to 10  | Done        |
| 5 Polish and ship                             | F-16 to F-19 | 11 to 14 | In progress |

## `fx.js` modules ported (26 of 28)

`magnetic` and `magneticBase` are not ported: in `fx.js` they only run without the custom cursor, and the cursor is on for every fine pointer, so neither ever ran on the Webflow site. The mobile menu (not a numbered module) is the `Nav` client component.

- [x] lenis (F-09)
- [x] progress (F-09)
- [x] reveals (F-09)
- [x] links (F-10)
- [x] enter (F-10)
- [x] heroIntro (F-10)
- [x] caseIntro (F-10)
- [x] loader (F-11)
- [x] cursor (F-12)
- [x] spotlight (F-12)
- [x] split (F-13)
- [x] scramble (F-13)
- [x] read (F-13)
- [x] journey (F-14)
- [x] rover (F-15)
- [x] minis (F-15)
- [x] interactions (F-16)
- [x] roll (F-16)
- [ ] magnetic (F-16): not applicable, see above
- [ ] magneticBase (F-16): not applicable, see above
- [x] move (F-16)
- [x] marquee (F-17)
- [x] heroOut (F-17)
- [x] work (F-17)
- [x] case (F-17)
- [x] nav (F-18)
- [x] spy (F-18)
- [x] copy (F-18)

## Routes signed off for visual parity (0 of 7)

- [ ] `/`
- [ ] `/work/rover`
- [ ] `/work/platform`
- [ ] `/work/ess`
- [ ] `/work/promptomat`
- [ ] `/work/parish`
- [ ] 404

## Metrics (Actual column in `docs/design.md` section 9)

Fill these in as they are measured: first-load JavaScript per route (Stage 1 baseline, D-24), Lighthouse scores, leak test result.

## Help ladder: rung 4 (pair) assists

| Date       | Feature | What Claude Code wrote                                                                                                                                                 | Erwin's explain-back and answers                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-10-19 | F-02    | `LinkButton.tsx` (type-driven `switch`, `clsx` classes, `data-*` hooks), `LinkButton.module.css` (ported from `.btn-*` and `.contact-email`), `Icons/ExternalIcon.tsx` | `type` decides behaviour, `variant` decides styling, the native `type` means something else (mechanism added by Claude: `Omit` plus destructuring before `...rest`). Questions: a mislabelled `type="page"` on `mailto:` still opens mail through `next/link`, caught by the content schema rule once `type` is in the JSON (correct); `noopener` stops the new page controlling this tab (correct), `noreferrer` stops sending the Referer (close) |
| 2026-12-29 | F-02    | `Chip`, `Eyebrow`, `SectionHead`, `StatusPill` and `Card` with their CSS Modules, written from the failing tests at Erwin's request (D-06 set aside for the session)   | Pending: teach-back owed in PR #6. Questions asked: why `data-ui="card"` still matters when `as` changes the tag, and why `Chip` writes `data-tone="default"` into the DOM instead of leaving the attribute off                                                                                                                                                                                                                                     |

## Weak spots to revisit

- Links vs buttons and what decides behaviour: settled after several rounds (D-38, D-39, D-42). Revisit by having Erwin pick `type` for every link when F-03 and F-04 add them to the JSON.
- `target` vs `rel`: first answer mixed up which attribute opens a new tab.
- SVG imports are not components without SVGR (the `withIcon` crash).

## Webflow sync log (D-22)

Every content change after v1 is listed here with the date the Webflow site got the same change.

| Date       | Change                                                                                                                                                                                                 | Webflow                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| 2026-11-18 | City dropped from the location (meta, hero card, contact card): now just "Indonesia"                                                                                                                   | Pending: Erwin updates Webflow            |
| 2026-11-17 | Hero status pill removed (D-35); `hero.status` dropped from `site.json` and the kit                                                                                                                    | Pending: Erwin removes it on Webflow      |
| 2026-11-17 | Marquee words moved from `fx.js` into `site.json` (`hero.marquee`); kit updated too (D-29)                                                                                                             | Not needed: same words already on Webflow |
| 2026-10-14 | D-23 em dashes in `site.json` (10 fields): section eyebrows use "01 · About" style; hero intro, about paragraph 2, Promptomat milestone note and OSSU repo description reworded with a colon or commas | Pending: Erwin applies after v1 ships     |

## Session log

### 2026-10-08 · Cowork (design)

- Brainstorm finished. Design document v1.0 signed off by Erwin. No Open decisions.
- Handoff files written: `docs/design.md`, `docs/design.pdf`, `docs/decisions.md`, `docs/brainstorm-notes.md`, `docs/features/F-01-repo-foundation.md`, this file, `CLAUDE.md`.
- `BUILD-GUIDE.md` (local, gitignored) refreshed from the current kit.
- Next: open the repo in Claude Code and say "Start the session ritual". Begin F-01.

### 2026-10-14 · Day 1 · F-01 Repo foundation

**What changed**

- Handoff committed; timebox set with Day 1 = 14 Oct (Erwin's call).
- Tasks 1 to 10 done on `chore/F-01-foundation` (all chores, Claude Code): package rename, placeholder page, `pnpm sync:kit`, failing schema test, Zod schema and loaders, em dash fix (wording approved by Erwin), Playwright with three engines and smoke test, CI workflow, commitlint hook, README.
- Repo pushed to `Blackpossum/software-engineer-portfolio`, default branch set to `main`, PR #1 merged by Erwin. CI green: lint, format, typecheck, 12 unit tests, build, smoke test in Chromium, Firefox and WebKit.
- Vercel connected (task 11, Erwin). Production deploys from `main`.
- History rewritten before the first push (Erwin's request): agent files removed (D-28) and commit trailers dropped. Nothing public was affected.

**Acceptance criteria:** AC1 to AC5 and AC7 met. AC4: the "Protect main" ruleset requires `checks` and blocked a direct push to `main`. AC6: no preview on PR #1 (Vercel was connected after its last push); the PR for this log is the first one Vercel can preview.

**Judgement calls (logged per CLAUDE.md)**

- `tokens.css` is not synced: colours already match the kit, and the kit's font variables would override `next/font`.
- Synced files are in `.prettierignore`, so they stay byte-identical to the kit and the sync dry run can confirm a match.
- The package is an ES module (`"type": "module"`), so Node runs the TypeScript sync script without a warning.
- `ContentSchema` (site and cases together) added to the F-01 API contract: cross-file checks need both files.
- The placeholder page hardcodes two lines of copy until F-04 replaces it.
- WebKit runs in CI only: Playwright's WebKit needs Ubuntu's ICU 74 and Fedora 44 ships 77 (Erwin chose CI only over a container). `pnpm test:e2e:local` runs Chromium and Firefox.
- `pnpm typecheck` runs `next typegen` first: route types such as `LayoutProps` only exist after typegen, dev or build, so the first CI run failed without it.

**New decisions:** D-28 (agent instruction files stay local, `docs/` public), D-29 (content fixes go to the kit and the repo together).

**Teach-back and 2 questions:** skipped (Erwin's call, 14 Oct). F-01 was all chores by Claude Code, so there was no Erwin-written code to explain. The 2 questions (why the loaders import `server-only`; `import type` and D-27) carry over to F-02, where they apply to Erwin's first components.

**Weak spots:** none yet (no Erwin-written code this session).

**Next step:** Erwin: teach-back in PR #1, confirm the Vercel preview on the session log PR, apply the em dash edits to Webflow after v1. Next session: F-02 Tokens, fonts, base reset and shared UI (first feature Erwin codes; Claude Code mentors).

AC6 confirmed: Vercel posted a preview on PR #2.

### 2026-11-17 · v1 shipped (D-30 to D-33)

**What changed**

- Home, the five case studies and the 404 render from `site.json` and `cases.json` with the Webflow class names (D-32).
- Motion layer ported from `fx.js` into `src/motion/` (D-33). Pages are separate documents and the wipe covers the load (D-31).
- Animated diagrams play only on screen and hold a still frame for reduced motion (`Diagram` component).
- E2E: every route returns 200 with no console errors, unknown routes 404, the mobile menu and the page wipe work.
- `archive/manual-rebuild-start` keeps the F-01 state for a from-scratch rebuild.

**Next step:** sign off each route against the Webflow site, record first-load JS and Lighthouse in `docs/design.md` section 9.

### 2026-11-17 · macOS cursor (D-34, D-35)

- The custom disc cursor is replaced by CSS cursors: a lime macOS-style arrow and hand with a black outline, and the I-beam over text. The hover pull and card lift are kept (`src/motion/pointer.ts`).
- The hero status pill is gone; the contact card keeps its own.
- Fix: the hero buttons use `fromTo`, so they always end at rest after the intro (one of them could stay 16px low).

### 2026-12-29 · F-02 Tokens, fonts, base reset and shared UI (continued)

**What changed**

- The five remaining shared components written from their failing tests at Erwin's request: `Chip`, `Eyebrow`, `SectionHead`, `StatusPill` and `Card`, each with its own CSS Module, ported from the `site.css` classes in the spec's API contract.
- Four conventional commits on `feat/F-02-tokens-shared-ui`, pushed. PR #6 opened against `main` with the Definition of Done, the component to Webflow class table and the open questions.
- Verified: `pnpm typecheck`, `pnpm lint:js` and Prettier clean; Vitest 66 of 67 passing.

**Acceptance criteria:** AC5 to AC10 are covered by the five test files and green. AC3 and AC4 are green except the ExternalIcon test (see below). AC1, AC2 and AC11 are unchanged from the earlier commits. Visual parity at 1440, 991, 767 and 390 px is not checked: no page renders these components until F-03 and F-04.

**Judgement calls (logged per CLAUDE.md)**

- `Card` props are typed `HTMLAttributes<HTMLElement>`, not `ComponentProps<"div">`: a div's `ref` and event handlers are not assignable to an `li`, so `as="li"` would not typecheck. Every prop AC9 asks to forward lives on `HTMLAttributes`.
- `Chip` renders a base class plus `accent` and `small` modifiers instead of one class per tone and size. "default" is both a tone value and a size value, so a `styles[tone]` plus `styles[size]` lookup would collide on a single class name.
- `SectionHead` stacks its row layout at 479 px, following `site.css`. Spec section 5 says 767 px. Raised in PR #6 for Erwin to settle; it is one media query either way.
- `SectionHead` wraps the Eyebrow and the `<h2>` in an inner div (the `.section-head-left` of `site.css`), so the row layout has two flex children.
- D-06 (never write component code unless Erwin asks for rung 4) was set aside for this session at Erwin's explicit request. Logged as a rung 4 assist above; the teach-back is owed in PR #6.

**Open, for Erwin**

- `src/components/ui/Icons/Icon.tsx`: `CreateIcon` never renders `data-ui="external-icon"`, which D-43 requires, so one LinkButton test is red and CI will fail on PR #6. Two more deviations in the same file: `role={label}` with `aria-label={label ? "img" : undefined}` looks swapped (`role="img"` plus `aria-label={label}`), and `fill="currentColor"` contradicts the spec's "keeps the icon's own stroke, no forced fill".
- Timebox (D-09, D-26): the plan put full parity at 31 Oct and the hard cap at 7 Nov. Both dates have passed. The timebox needs re-planning with Erwin before F-03, not scope cuts.

**Teach-back and 2 questions:** the "How it works" section in PR #6 is still empty. Questions asked: (1) `Card` renders a div, an article or an li, so why does `data-ui="card"` still matter when the tag changes, and what would break in F-09 if the motion code targeted the CSS Module class instead? (2) `Chip` renders `data-tone="default"` even when nothing sets `tone`: why write the default into the DOM rather than leaving the attribute off? The two carried over from F-01 (why the loaders import `server-only`; `import type` and D-27) are still open.

**Weak spots:** nothing new from Erwin's own code this session, since Claude Code wrote the five components. The three in the list above still stand.

**Merged with `main` (29 Dec)**

- `main` had shipped v1 in the meantime (D-30), so the branch was merged with it rather than the other way round. Only `docs/decisions.md` and `docs/progress.md` conflicted.
- Both lines of work had numbered their decisions from D-30. `main`'s D-30 to D-35 keep their numbers; the branch's eight rows are renumbered D-36 to D-43, and every reference to them in the F-02 spec, `CLAUDE.md`, `src/test/axe.ts` and `LinkButton.test.tsx` was updated. New rows continue from D-45.
- D-44 added: new shared components are CSS Modules with `data-*` hooks, so `main`'s D-32 (global Webflow classes) is marked superseded for new components. The pages shipped in v1 keep their global classes until a feature moves them. The five components merge as an unused library next to the flat `ui/*.tsx` files `main` already uses; reconciling the two is not part of F-02.
- The timebox note above is superseded by D-30.

**Next step:** Erwin writes the teach-back in PR #6.

### 2026-12-29 · SectionHead reconciled (D-46)

**What changed**

- The duplicate `SectionHead` is gone. One component lives at `src/components/ui/SectionHead/SectionHead.tsx`: F-02's API (forwarded props, merged `className`, `data-ui` and `data-layout` hooks) on the markup and global classes that the shipped pages already used. `src/components/ui/SectionHead.tsx` is deleted and the four home sections import the new path.
- `meta` replaces `aside` and takes a `ReactNode`: a string renders as the `.section-meta` line (Work), an element renders as given (the Skills legend, the Repos link). Journey passes neither.
- `SectionHead.module.css` and `Eyebrow.module.css` are deleted (D-46): `src/motion/reveals.ts` and `intros.ts` select `.eyebrow`, `.heading-l` and `.section-meta` by class name, so a hashed module class would have stopped every section reveal with no test to catch it.

**Verified:** the prerendered markup of `/` is byte-identical to before except the three added attributes and `<div class="eyebrow">` becoming `<p class="eyebrow">`, whose computed margins are the same (`.eyebrow` beats the global `p` rule on specificity). Lint, format, typecheck, 67 unit tests, build and 22 e2e tests in Chromium and Firefox all pass.

**Open:** `Chip`, `Card` and `StatusPill` are still unused duplicates of the shipped markup (`.chip`, the six card classes, `.status-pill`). The same question applies to them, and D-46 now says how to answer it. Moving the motion layer from class selectors to `data-*` (D-18) is still unscheduled.

**Next step:** decide whether `Chip`, `Card` and `StatusPill` follow D-46 or are dropped in favour of the shipped markup.
