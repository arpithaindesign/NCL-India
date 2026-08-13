# Course Page — Claude Code Build Handoff
From: chat build session, 13 Aug 2026 · For: Claude Code, working in a folder containing the four input files

## Files to place in the working folder before starting
1. `course-page-ibm.html` — the build so far (masthead + hero approved as the style gate)
2. `Coursepage_overview_v1_0.pdf` — layout authority (single page, 1728 x 8401)
3. `coursepage_design-tokens_tokens.json` — styling authority (Figma export)
4. `course-page-build-handoff.md` — copy authority (its FINAL COPY section is locked) plus interaction and placeholder rules

---

## PROMPT — paste this as your first message to Claude Code

Build out the remaining sections of `course-page-ibm.html`, a single-file HTML prototype of the Newcastle University India course details page (BSc Hons International Business Management, Hyderabad campus). The masthead and hero are already built and approved — they are the style gate. Match everything you add to their conventions.

### Authorities, in order
1. `Coursepage_overview_v1_0.pdf` is the layout authority: section order, card arrangements, the two-card study/focus layout. Rasterize regions of it with pymupdf (`pip install pymupdf`) to inspect layout and eyedrop colors. The page is 1728 wide and 8401 tall; the masthead and hero occupy roughly y 0 to 1240, so your work starts around y 1240.
2. `coursepage_design-tokens_tokens.json` is the styling authority. The CSS custom properties in the HTML head already map the `color/*` namespace (the course-page set) — style only from those variables. Do not invent colors or type sizes. Ignore the overlapping `colour/*` namespace; when in doubt, eyedrop the PDF.
3. The FINAL COPY section of `course-page-build-handoff.md` is the copy authority and is LOCKED. Reproduce it exactly — wording, punctuation, British spelling, capitalization. Do not rewrite, improve, shorten, or add. Follow that file's "Interaction and placeholder rules" for accordions, bracketed copy, held blocks, and image placeholders, and its "Do-not list" throughout.

### What is already built — do not restructure
- Masthead (top nav, photo placeholder, navy title card with fact strip, in-page nav with the yellow "Register your interest" CTA) and the hero (gray-band headline plus body on white).
- Conventions the rest of the page must follow:
  - All styling from the CSS custom properties in `:root`. Type sizes are fluid: token value at the 1728 frame, scaling down via `clamp()` (see `--fs-heading` etc.).
  - Content aligns to a centered 1728px frame (`.frame`, `.container`); backgrounds run full-bleed. This matters on screens wider than 1728 — nothing may position itself off the viewport edge.
  - `.pending` class (dotted underline) for copy that is final in wording but awaiting factual confirmation; `.pending-block` for whole held blocks. Brackets never render.
  - `.img-ph` gray placeholder blocks for all photos, labelled by subject, at the PDF's aspect ratios. No fabricated logos, statistics, module descriptions, or accreditor wording.
  - Headings fall back to Helvetica Neue bold until the Derailed webfont arrives; the commented `@font-face` hook stays in place. If Derailed files (woff2/woff/otf) appear in the folder, wire the hook and confirm the file names in your report.
  - Minimal vanilla JS only: accordions as click/tap toggles (hover-expand fails on mobile), in-page nav smooth scroll. No frameworks, no CDN dependencies.
  - No section symbol anywhere. No em dashes in copy or UI labels.

### Sections to build, in PDF order
Give each section the id its in-page nav anchor expects: `#modules`, `#immersions`, `#careers`, `#entry`, `#fees`, `#admissions` (map ids to the most sensible section; every nav link must land somewhere real).

1. Skills you'll build — light section under the hero (the PDF folds this under its overview block; ours follows the hero).
2. What you'll study / What you'll focus on — the two-card layout: light-blue card (tint token) with intro and six accordion rows with plus icons (expansion content: one-line placeholder "Module description — from design"); navy card (rich-blue token) with the volatility question as lead and the five-bullet list verbatim.
3. Practice-led learning — with the "Explore course modules and assessments" CTA.
4. Immersions — intro, "Why should you do it?" bullets, three cards (International study, Paid placement, Short-term global projects) with photo placeholders. The bracketed "[in different markets]" on the Paid placement card renders in `.pending`.
5. Industry network and accreditations — prose plus three accreditor cards (AACSB, AMBA, EQUIS): name as label, "description pending accreditor wording" line in `.pending`, logo placeholders. The 1% Triple Crown sentence renders in `.pending`.
6. Career directions and support — intro, the six role/domain pairs as cards per the PDF, employer logo strip as gray tiles labelled "Employer logos — pending approval", career support block wholly in `.pending-block` with its CTA.
7. Course benefits — six cards per the PDF grid; the three verify-tagged cards carry `.pending` on the flagged phrases.
8. Who this course is for — persona sentence, grade table with `.pending` on all four values, CTA.
9. Understand the investment — fee table (column header "Indicative tuition fee", INR 15 lakh/year and INR 25 lakh/year), funding links, CTA. Navy band per the PDF.
10. Closing block — headline "Your global career can start here" (keep Option 2 "Start the conversation" in an HTML comment marked SWAP-CANDIDATE), body with the bracketed founding-cohort sentence in `.pending`, "Register your interest" CTA, plus the "Talk to a course advisor" card with its copy and "Speak to an advisor" CTA.
11. Related courses — three cards (Accounting and Finance, Management Entrepreneurship and Innovation, Business Management); the Business Management body text is a placeholder line "Body text pending from design".
12. Footer — "Register your interest" CTA and the regulatory line verbatim.

All CTAs are non-functional (`href="#"`) except in-page nav anchors.

### Browser testing — run this yourself, do not hand untested work back
Set up Playwright (Python: `pip install playwright && python -m playwright install chromium`, or headless-shell if the full download fails). After building, run this loop until clean:

1. Screenshot the page full-page at widths 2560, 1728, 1440, 1280, 1024, 768, 390.
2. Automated checks at every width:
   - `document.documentElement.scrollWidth <= viewport width` (no horizontal overflow)
   - No element overlaps another interactive element (spot-check the in-page nav CTA against its links, and card grids at intermediate widths)
   - The masthead fact strip holds one row at 1024 and above
   - On 2560, all content aligns to the centered 1728 frame — nothing hugs the viewport edge
   - Every in-page nav anchor resolves to an existing id and scrolls
   - Accordions open and close on click; focus states visible on keyboard tab
3. Visual comparison: rasterize the matching PDF region (pymupdf, matrix 1:1, clipped by y-range) and screenshot-crop the same section at 1728. Compare side by side — structure, spacing rhythm, card arrangement, colors. Fix mismatches before moving on. Copy is compared against the handoff's FINAL COPY, not against the PDF (the PDF carries superseded copy).
4. Re-run the full loop after any fix. Finish only when a complete pass is clean.

Deliverables: the finished `course-page-ibm.html`, plus a `screenshots/` folder with the final full-page captures at all seven widths, and a short build report listing: sections built, every `.pending` item rendered, any judgment calls made where the PDF and the locked copy disagreed on structure, and anything you could not verify.

Report progress at three milestones (sections built, first test pass, final clean pass) with a one-line note of remaining context/token headroom at each.
