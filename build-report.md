# Course Page Build Report — course-page-ibm.html
13 August 2026 · Claude Code session · BSc (Hons) International Business Management, Newcastle University India

## Sources used
- Layout: `Coursepage_overview_v1.0.pdf` (rasterised and pixel-measured region by region)
- Styling: `coursepage_design-tokens.tokens.json` (`color/*` namespace, already mapped in `:root`)
- Copy: the locked review copy was not in the folder as `course-page-build-handoff.md`; I pulled it from the Drive doc **course-page-ibm-review-copy** (updated 13 Aug 2026, 04:07) and reproduced its FINAL COPY verbatim. Flag if a newer copy doc exists.

## Sections built (PDF order)
1. Masthead + hero — pre-existing; alignment corrected (see below)
2. Skills you'll build — white, 800px prose column, bold block head per PDF hierarchy
3. What you'll study / What you'll focus on (`#modules`) — tint card with 6 accordion rows (click/tap, plus icons, placeholder "Module description — from design"); rich-blue card with volatility lead and the five question bullets from the PDF verbatim
4. Practice-led learning — with "Explore course modules and assessments" CTA
5. Immersions (`#immersions`) — intro + "Why should you do it?" bullets, three cards (photo placeholders inset left 48 / flush right+bottom, as in the PDF); middle card rich blue, retitled **Paid placement** per locked copy
6. Industry network + accreditations — prose, then breaker band: 'Triple Crown' accredited left, three accreditor cards (AACSB, AMBA, EQUIS) with logo placeholders
7. Career directions and support (`#careers`) — tint band, six role/domain columns with line icons, employer strip as gray tiles, career support block wholly in `.pending-block`
8. Course benefits — six cards on breaker band, 3x2 grid
9. Who this course is for (`#entry`) — persona sentence + requirements table
10. Understand the investment (`#fees`) — rich-blue band, fee table ("Indicative tuition fee", INR 15 lakh/year, INR 25 lakh/year per the build handoff), funding links, accent-blue CTA
11. Closing block (`#admissions`) — "Your global career can start here" (Option 2 kept as SWAP-CANDIDATE HTML comment), advisor card over photo
12. Related courses — 3-card strip, third card clipped at frame edge as in the PDF, 01/03 pagination
13. Footer — logo placeholder, regulatory line verbatim, yellow "Register your interest" CTA

## Masthead/hero alignment fixes (the review you asked for)
Measured against PDF word/pixel coordinates at the 1728 frame; all now within ±4px:
- Title card: red bar moved to x196 (was 228), heading text to x228 (was 256), kicker upsized 16→20px to match the PDF, card top now 379 (pad/gap retuned)
- Fact strip: starts x217 per PDF, column gutters 13px (were 22), row height 80
- In-page nav: band height 100 (was 120), link gap 48 (was 44), links start x206, CTA right edge pinned
- Top nav: link group starts at x524 per PDF (was auto-centred ~598), Contact us right edge x1631, Search–Contact gap 64
- Hero + all prose columns: text column now starts x464 (800px column, was 24px too narrow)
- Full-bleed hero rule recoloured to the stroke token #bababa

## Every `.pending` item rendered
1. Masthead: "Class XII" (boards pending)
2. Immersions, Paid placement card: "in different markets"
3. Accreditations: "Only 1% of business schools worldwide hold all three accreditations."
4. Accreditor cards ×3: "Description pending accreditor wording"
5. Career support: whole block in `.pending-block` (heading, body, CTA)
6. Course benefits: "Paid research and a one-year industry placement…", "Small-group teaching, client projects…", "Personalised academic and career advising from day one"
7. Entry requirements: all four grade values (ABB, 32 points, A2, A)
8. Closing: "Admissions for the founding cohort open ahead of the September 2028 intake."
9. Related courses, Business Management card: "Body text pending from design"

## Judgment calls
- **Fee values**: the Drive copy doc's export mangled the figures ("INR 125 lakh" / "INR 1425 lakh"); the build handoff pins them as INR 15 lakh/year and INR 25 lakh/year, which also matches the PDF table — used those.
- **Persona sentence**: the copy doc reads "aspiring entrepreneursfounders" (an export artifact); rendered as "aspiring entrepreneurs". Confirm whether "founders" was the intended survivor.
- **"Know about immersions" CTA** (in the PDF) is absent from the locked copy and the handoff's immersions spec — dropped.
- **Closing CTA colour**: PDF's closing button is accent blue ("How to apply"); kept accent blue for "Register your interest" there, yellow retained in nav/footer per PDF. Swap to yellow if the sitewide CTA identity should win.
- **Skills heading size**: rendered at the PDF's 20px bold block-head level (its 28px heading in that block was absorbed into our approved hero).
- **In-page nav CTA inset**: PDF's "Apply now" ends at x1548 (180 inset); our longer "Register your interest" can't fit there without clipping links, so it sits at the footer CTA's inset (127). Links remain exactly per PDF.
- **Related-courses arrows**: prev/next buttons scroll the strip one card (3 lines of vanilla JS beyond the sanctioned accordion/scroll code); the strip also scrolls natively.
- **Fact-strip Duration column**: locked copy's sub-line wraps to two lines (PDF's shorter superseded line was one), making the card ~6px taller than the PDF at 1728.

## Verification (all clean at final pass)
- Widths 2560/1728/1440/1280/1024/768/390: no horizontal overflow; screenshots in `screenshots/`
- 49 position checks vs PDF coordinates at 1728: all within ±4px
- Fact strip holds one row at ≥1024; in-page CTA never collides with links; links never clipped
- 2560: all content centred to the 1728 frame (title card, hero column, footer CTA checked)
- All 7 in-page anchors resolve and scroll; accordions toggle by click and keyboard (aria-expanded wired); focus-visible outlines on both light and dark surfaces
- Copy compared against the locked doc, not the PDF (PDF carries superseded copy)

## Update, 13 Aug: design assets wired in

Assets from the Drive folder (`icons and logo`, `imagery`, `components`, owner arpitha.indesign@gmail.com) are downloaded to `assets/` and live in the page. Component reference exports are in `design-refs/` for comparison; they are not embedded.

**Placeholders replaced**: masthead cover photo, university logo (top nav and footer, transparent PNG with white wordmark), three immersion photos (student mobility, work placement, global projects), closing-block photo, three accreditor badges (AACSB, AMBA, EQUIS), eight employer logos (Accenture, Whitbread, Capita, EY, KPMG, Amazon, Barclays, British Airways), and all twelve icons: six career-role icons and six benefit icons, mapped in PDF order. The icon PNGs carry their own tint circle in the alpha channel (20% on role icons, 80% on benefit icons), so they are used as supplied.

**Copy recovered from the design**: the six accordion module descriptions, previously the placeholder "Module description — from design", are now the real text from the `Mod 1`–`Mod 6` component exports.

**Design note applied** (`instructions` file in the folder): the in-page tab bar is now sticky and acts as the main navigation; the active tab underline is the tint accent #cde8f6, not white (this was a genuine error in the first build, confirmed against the PDF); the two study/focus cards hold equal height; top-nav side margin is 80px.

**Accordion interaction**: the design note asks for hover-expand reverting on mouseleave; the build handoff requires click/tap because hover never fires on touch. Both are wired. Hover drives it on hover-capable pointers, click pins a row open (so clicking an already-hovered row does not collapse it), and keyboard focus opens. The cards reserve the tallest expanded height, so expanding never shifts the page.

### Conflicts that need your decision
1. **Footer copy.** The `Footer.png` design export carries a prototype disclaimer: "TBH Education prepared this site to illustrate proposed messaging and structure… TBH Education, August 2026." with the CTA "Register for 2028 admissions updates". The locked copy has the UGC regulatory line and "Register your interest". **The locked copy is what is in the build.** These look like two different things (a pitch-prototype disclaimer vs the real regulatory footer) rather than a revision, so confirm which belongs on this page.
2. **Employer strip claim.** With real logos supplied, the strip label is now the PDF's "A few of the businesses that have hired our graduates", marked `.pending`: the India campus has no graduates yet (first intake 2028), so this claim needs approval or a rewrite.
3. **"Prototype" tag.** The supplied logo lockup has "Prototype" set beside "India campus" and it renders in both the nav and the footer. Intentional for the prototype, but it ships if nobody removes it.
4. **Nav band height.** `Nav Bar.png` exports at a 64px band; the PDF and the build use 80px. Left at the PDF value per the note to check before changing heights.
5. The design's tab-bar export spells the CTA "Regsiter your interest". Kept as "Register your interest" per the locked copy.

## Not verified / open
- Derailed webfont: no font files supplied — `@font-face` hook still commented, Helvetica Neue bold interim stands
- Accreditor card descriptions: logos supplied, wording still pending from the accreditors
- Related-courses photography: no images supplied, three placeholders remain
- Fee values, grade values, eligibility boards, 1% claim, careers-service claims: rendered but pending confirmation as marked
