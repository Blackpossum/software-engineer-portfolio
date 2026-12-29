# Progress

**Next feature: F-02 Tokens, fonts, base reset and shared UI.** F-01 merged on 14 Oct (PR #1 and #2).

Production (D-08): https://software-engineer-portfolio-lovat.vercel.app (`software-engineer-portfolio.vercel.app` belongs to someone else). Previews stay behind Vercel login.

Current stage: 1, Foundation (Days 1 to 2). Timebox shifted by 4 days on 19 Oct (D-34): Day 1 = 18 Oct, so 19 Oct is Day 2. v1 (Day 7) = 24 Oct; full parity (Day 14) = 31 Oct; hard cap (Day 21) = 7 Nov. Originally Day 1 was 14 Oct.

Timebox (D-09): full parity in 14 days, hard cap 21. Week 1 (Days 1 to 7) must end with a shippable v1 on `vercel.app`.

## Stages

| Stage                                         | Features     | Days     | State       |
| --------------------------------------------- | ------------ | -------- | ----------- |
| 1 Foundation                                  | F-01 to F-03 | 1 to 2   | In progress |
| 2 Static parity                               | F-04 to F-08 | 3 to 5   | Not started |
| 3 Motion foundation and navigation (v1 ships) | F-09, F-10   | 6 to 7   | Not started |
| 4 Signature effects                           | F-11 to F-15 | 8 to 10  | Not started |
| 5 Polish and ship                             | F-16 to F-19 | 11 to 14 | Not started |

## `fx.js` modules ported (0 of 28)

- [ ] lenis (F-09)
- [ ] progress (F-09)
- [ ] reveals (F-09)
- [ ] links (F-10)
- [ ] enter (F-10)
- [ ] heroIntro (F-10)
- [ ] caseIntro (F-10)
- [ ] loader (F-11)
- [ ] cursor (F-12)
- [ ] spotlight (F-12)
- [ ] split (F-13)
- [ ] scramble (F-13)
- [ ] read (F-13)
- [ ] journey (F-14)
- [ ] rover (F-15)
- [ ] minis (F-15)
- [ ] interactions (F-16)
- [ ] roll (F-16)
- [ ] magnetic (F-16)
- [ ] magneticBase (F-16)
- [ ] move (F-16)
- [ ] marquee (F-17)
- [ ] heroOut (F-17)
- [ ] work (F-17)
- [ ] case (F-17)
- [ ] nav (F-18)
- [ ] spy (F-18)
- [ ] copy (F-18)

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

- Links vs buttons and what decides behaviour: settled after several rounds (D-32, D-33, D-36). Revisit by having Erwin pick `type` for every link when F-03 and F-04 add them to the JSON.
- `target` vs `rel`: first answer mixed up which attribute opens a new tab.
- SVG imports are not components without SVGR (the `withIcon` crash).

## Webflow sync log (D-22)

Every content change after v1 is listed here with the date the Webflow site got the same change.

| Date       | Change                                                                                                                                                                                                 | Webflow                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| 2026-10-14 | D-23 em dashes in `site.json` (10 fields): section eyebrows use "01 · About" style; hero intro, about paragraph 2, Promptomat milestone note and OSSU repo description reworded with a colon or commas | Pending: Erwin applies after v1 ships |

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

**Next step:** F-02 Tokens, fonts, base reset and shared UI (first feature Erwin codes; Claude Code mentors). Erwin applies the em dash edits to Webflow after v1. AC6 confirmed: Vercel posted a preview on PR #2.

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

- `src/components/ui/Icons/Icon.tsx`: `CreateIcon` never renders `data-ui="external-icon"`, which D-37 requires, so one LinkButton test is red and CI will fail on PR #6. Two more deviations in the same file: `role={label}` with `aria-label={label ? "img" : undefined}` looks swapped (`role="img"` plus `aria-label={label}`), and `fill="currentColor"` contradicts the spec's "keeps the icon's own stroke, no forced fill".
- Timebox (D-09, D-26): the plan put full parity at 31 Oct and the hard cap at 7 Nov. Both dates have passed. The timebox needs re-planning with Erwin before F-03, not scope cuts.

**Teach-back and 2 questions:** the "How it works" section in PR #6 is still empty. Questions asked: (1) `Card` renders a div, an article or an li, so why does `data-ui="card"` still matter when the tag changes, and what would break in F-09 if the motion code targeted the CSS Module class instead? (2) `Chip` renders `data-tone="default"` even when nothing sets `tone`: why write the default into the DOM rather than leaving the attribute off? The two carried over from F-01 (why the loaders import `server-only`; `import type` and D-27) are still open.

**Weak spots:** nothing new from Erwin's own code this session, since Claude Code wrote the five components. The three in the list above still stand.

**Next step:** Erwin fixes the `CreateIcon` `data-ui` hook and writes the teach-back in PR #6, then F-03 Container, Nav and Footer. Re-plan the timebox first.
