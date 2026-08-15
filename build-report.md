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
4. ~~Accreditor cards ×3~~ RESOLVED 14 Aug: descriptions supplied by Ajith and rendered plain (name labels dropped; the logos carry the names)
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

### Update, 14 Aug: authority order confirmed, prototype markers removed

Ajith confirmed: Arpitha's design instructions and exports outrank the PDF; the review-copy doc stays the copy authority; the page is no longer a prototype.

**Applied from the design exports** (the two exact-3x exports, Nav Bar and Footer):
- Top nav band 80 → 64px, logo 56px, links start x593 with 40px gaps at 18px, per the nav-bar export
- Footer band → 310px: logo 94px at x120, CTA right edge x1609 top-aligned with the logo
- Active tab underline now runs flush to the bottom edge of the tab band (tab-bar export); the tab-bar and mod exports are arbitrary-zoom crops, so they informed style only, not sizes
- "Prototype" erased from the logo asset (nav + footer); original kept at `design-refs/logo-original-with-prototype.png`

**Copy re-checked against the doc (14 Aug)**: unchanged from the build; no edits to apply. One open comment from Harsh on the Career support block: "Adapt language to suit India", anchored to the "largest and best of any UK university" sentence. The block is already wholly `.pending-block`; the comment needs a copy decision from UMM before it can land.

**Prototype-artifact sweep** (page itself is clean; these are the remaining unfinished-looking items that would ship as-is):
- "Body text pending from design" on the Business Management related card
- "Description pending accreditor wording" on the three accreditor cards
- Three related-course photos still gray placeholders (no imagery supplied)
- All `.pending` dotted underlines and the career-support dotted outline are review markers; before go-live they need their facts confirmed and the marker styling retired
- The `Footer.png` design export still carries the TBH Education prototype disclaimer and "Register for 2028 admissions updates" CTA; the build uses the locked copy (UGC line, "Register your interest"), but the design file should be updated so nobody reapplies it
- The tab-bar export spells its CTA "Regsiter your interest"; the build keeps "Register your interest" per the locked copy

### Update, 14 Aug (later): Harsh's suggested edits found and applied

The review-copy doc contains **suggestion-mode edits**; every plain-text export flattens them by concatenating deleted and inserted characters, which is what produced "INR 125 lakh", "INR 1425 lakh", and "entrepreneursfounders" in earlier reads. Rendering the doc's PDF export and isolating the suggestion-coloured spans (#137333) resolved them:

- **Fees (applied)**: 15 struck → 12 inserted; 25 struck → 14 inserted. The page now reads **Indian student: INR 12 lakh/year · International student: INR 14 lakh/year**. The 15/25 in the build handoff and the PDF are superseded.
- **Persona sentence (already correct)**: original "…consultants, or founders" with "aspiring entrepreneurs" and "minimum" inserted — the accepted state is exactly what the build has carried since v1.

Those are the only two suggestion sites in the doc. After applying, all 48 copy blocks were re-verified verbatim against the rendered page, with a stale-value sweep confirming no "INR 15 lakh", "INR 25 lakh", "founders", or superseded phrasing anywhere.

Note: the suggestions are still open (unaccepted) in the doc; the build reflects their accepted state per Ajith's direction.

### Update, 14 Aug (later still): immersion card row redesigned at Ajith's request

A deliberate divergence from the mock, requested with a free hand ("don't mind Arpitha's system for now"): one shared 28px inner margin for headings and body, photos full-bleed to the card edges (kills the one-sided offset sliver), all three cards in tint with equal emphasis (navy middle flattened), and crop focus kept on the subjects — card 3's crop pinned hard left so the Apple-branded laptop stays out of frame at all rendered sizes. Logged in `design-notes-for-arpitha.md` for her to ratify or counter-propose.

### Update, 14 Aug (evening): Prototype tag reinstated

Harsh wants the "Prototype" tag kept. The logo asset is restored to the original supplied file (tag beside "India campus", rendering in top nav and footer). The 14 Aug morning erasure is reversed; a tag-free copy is preserved in `design-refs/logo-no-prototype.png` for whenever the site formally drops prototype status.

### Update, 14 Aug (night): TBH disclaimer restored; homepage joins the repo

- Course-page footer now carries the TBH Education disclaimer verbatim (per Harsh), followed by the UGC regulatory line; the "Prototype" logo tag and this disclaimer are the two intentional prototype markers.
- The homepage (`index.html` + `home-assets/`) moved into the repo root from Ajith's "home page" folder. First pass done: fluid frame replacing the fixed 1728px canvas, clamp() type tokens, responsive layer (nav wrap, hero unclamped, two-column rows stacking, careers/entrepreneurship flattening at small widths), and the shared self-hosted fonts wired via @font-face. Pre-existing bug found and fixed: the stats strip (Russell Group, QS rankings…) was pushed off-canvas at every width by an unconstrained flex column. Layered sections (entrepreneurship, careers, india-campus, alumni-uk) render acceptably but deserve a designed mobile pass next iteration.

### Update, 14 Aug (early hours): Arpitha's course-detail page repaired and committed

`course-detail.html` — Arpitha's redesign of the IBM course page in the homepage's design language — arrived at the repo root but was authored to live beside `Imagery/` and `script.js` (the `home-assets` layout), so every image, icon, and the script 404ed and the page carried no `@font-face` block at all. Fixed without touching layout or copy: all asset paths now point into `home-assets/`, and the five self-hosted font declarations are inlined with root-relative URLs. Verified with Playwright at 1728: zero broken images, all five faces load, no console errors; full-page screenshot (taken after a scroll pass, since the page hides `.reveal` blocks until the IntersectionObserver fires) saved to `screenshots/course-detail-1728-full.png`. Known and left alone: the page is a fixed 1728px canvas, so it overflows below 1728 (no responsive layer yet), and the sticky tab bar's "Register your interest" CTA overlaps the "Admissions" tab at 1728. Also new and uncommitted: `coursepage icons and logo/`, `coursepage imagery/`, and `coursepagemods_component-tokens.tokens.json` — Arpitha's drops for the coming course-page iteration, held out of git until their placement is decided. Plan agreed with Ajith: iterate on `course-page-ibm.html`, borrowing tokens/design from this page.

### Update, 14 Aug (early hours, later): Arpitha's page becomes the iteration base; missing sections built

Ajith's call: iterate on `course-detail.html` (Arpitha's page) rather than `course-page-ibm.html`. The three sections her page lacked against the IBM page are now built, per his instruction "stick to the same components used by Arpitha in her page, but borrow the content from the ibm page":

- **Closing/admissions**: her who-for two-column pattern; left = subheading + lede (founding-cohort sentence kept `.pending`) + the shared yellow `.cta`; right = the committed `assets/img/how-to-apply-nudge.webp` (byte-identical to her `coursepage imagery/how to apply nudge.webp` drop) over an advisor card in the benefit-card border treatment. The tab bar's dead Admissions link now anchors here.
- **Related courses**: the homepage `course-card` component (CSS ported verbatim from `style.css`) on her 1364px content width, three cards, `.img-ph` placeholders (photography still unsupplied — same open item as the IBM page). Meta copy is IBM's "Newcastle Business School | BSc Honours | 3 years"; the list wraps per item, not mid-phrase. IBM's carousel arrows were not carried over — three cards fit the canvas, so the controls would be dead.
- **Site footer**: identical to `index.html`'s footer plus the UGC regulatory line from the IBM footer; TBH disclaimer present; CTA reads "Register your interest" (course-page identity). Prototype tag remains in the top-nav lockup.

Also ported into her page: the `.pending` dotted-underline convention, `scroll-margin-top: 120px` on anchored ids (the sticky tab bar is 96px tall and previously covered jumped-to headings), and reduced-motion cover for the card-hover scale. Verified at 1728 and 2560: no broken images (lazy-loaded ones checked after a scroll pass), all anchors resolve and land clear of the tab bar, no console errors, frame centred. Still open on this page: fixed 1728 canvas (no responsive layer), tab-bar CTA overlapping the Admissions tab, existing-section copy not yet reconciled against the doc (e.g. "INR 12,00,000 lakh/year" reads doubly denominated — should be "12 lakh" or "12,00,000"), and related-courses photography.

### Update, 14 Aug: course-detail fee copy, tab bar, and responsiveness

Three fixes on the new base page, all verified with the seven-width sweep (no horizontal overflow, no broken images after a lazy-load scroll pass, Derailed loads, anchors clear the sticky bar):

- **Fees**: "INR 12,00,000 lakh/year" / "INR 14,00,000 lakh/year" corrected to the IBM page's "INR 12 lakh/year" / "INR 14 lakh/year".
- **Tab bar**: the Figma 1364px row cannot hold seven tabs plus "Register your interest" (~1420px needed), so the CTA covered the Admissions tab — same root cause as the IBM page's in-page-nav divergence. The row now sizes to fit-content (centred, all component spacing intact); the tab list scrolls horizontally where it cannot fit, and the bar stacks below 900 (scroll-margin raised there so anchors still clear it).
- **Responsive layer**: tokens re-synced from style.css (the page had the pre-fluid copies — fixed px type, fixed 1728 frame), then a breakpoint layer at 1440/1280/1100/900/640 mirroring the homepage system: two-column sections (who-for, fees, closing) go fluid then stack, module and immersion cards stack, benefits grid steps 3-2-1, career icons and both logo strips wrap, related cards stack (with the mandatory flex: 0 0 auto), nav collapses to the scrolling-links pattern, footer stacks. Recurring trap fixed in six places (hero inner, accreditations intro/bar, career-pathways intro, immersions intro, fees blocks): content-sized flex wrappers make children's max-width:100% non-binding, so each wrapper got an explicit width bound.

Layout at 1728 is unchanged. For Arpitha: the tab-bar fit-content divergence (1364 → ~1458) is a new item for her ratification.

### Update, 14 Aug: horizontal scrollbar bands closed

Ajith saw a horizontal scrollbar. The seven test widths all passed, but a fine-grained sweep (every 16px, 360-1928) exposed three overflow bands sitting just above breakpoints, where fixed-width content only became flexible one breakpoint too late: 904-936 (accreditor logo strip, fixed 901px, flexible only at <=900), 1112-1128 (fees table, fixed 547px, couldn't shrink inside its flexed column), 1288-1352 (benefits grid, 3x424 held down to 1280). Fixes: the logo strip wraps and bounds at any width; fees blocks get real width bounds and the label column shrinks; the benefits grid steps to 2 columns at <=1440 (3 columns only genuinely fit above ~1430). Re-verified: zero overflow at every width 360-1928 in 4px steps, plus the standard seven-width checks. Lesson recorded: sweep fine-grained between breakpoints, not just at the seven canonical widths.

### Update, 14 Aug: course-detail copy reconciled against the review doc (flags only, nothing changed)

Full block-by-block reconciliation of course-detail.html against `course-page-ibm-review-copy`, using the PDF export to decode suggestion-mode edits (green #137333 spans rasterised). Suggestion state confirmed: "aspiring entrepreneurs" (founders struck), "The minimum qualifications" (minimum inserted), fees 12/14 lakh (15/25 struck) — the page matches all four accepted readings. Verbatim matches: hero body, skills paragraph, practice-led learning, immersions lede, why-bullets 1 and 3, two of three immersion cards, industry-network lede, career directions block, who-for values and CTA, fees table and tags, closing block, related cards, footer UGC line, in-page nav.

Drift found (page text is Arpitha's Figma copy; the doc outranks design-export text) - 12 wording mismatches: hero H1 missing leading "A"; study-card intro and focus-card lead entirely different from doc; practice CTA missing "and assessments"; immersions heading ("your graduation ... experiences" vs "your degree ... experience"); why-bullet 2 ("Increase/occupational" vs "Build/workplace"); why-bullet 4 missing "real"; card titled "Work placement" vs doc "Paid placement"; placement desc missing "[in different markets]"; network heading extra "and aligned learning"; Triple Crown title extra "for global credibility"; 1% sentence reworded; benefits lede and bullets 2/3/5/6 reworded; who-for tail sentence reworded; fees lede extra "available". Plus: masthead facts omit Eligibility (Class XII) and compress the duration wording; page carries almost no .pending markers where the doc brackets facts (entry values, benefit bullets, 1% claim, employer-strip claim, career-support block); known items reconfirmed (AACSB name wrong as supplied, employer "hired our graduates" claim, Harsh's open "Adapt language to suit India" comment on career support). Awaiting Ajith's call on aligning to the doc vs ratifying Arpitha's wording.

### Update, 14 Aug: benefits section reordered to match the copy doc; copy pass deferred

- Ajith deferred the copy alignment ("i'll come back to the copy later.. remind me") — reminder saved to session memory; the flag list stays in the entry above.
- "Course benefits" moved from after the modules section to after career support, mirroring the IBM page and the copy doc's running order. New order: hero > modules > immersions > accreditations (directions + support) > benefits > who-for > fees > closing > related > footer. Seams hold: benefits' grey breaker separates it from the tint career card above and the light who-for below.
- Employer logo strip: the 8 cells (196px each) never actually fit the career card's padded width at 1728; pre-responsive they silently overhung the padding box, and the responsive wrap guard turned that into a 7+1 wrap. Cells are now shrinkable (one row at ~176px each at 1728, matching the design intent) and the strip wraps at 196px full size below 1440.
Verified: section order asserted in-page, zero horizontal overflow 360-1928, standard seven-width checks green, screenshots refreshed.

### Update, 14 Aug: immersion-card row replicated from the IBM page

Ajith compared both renderings and asked for the IBM treatment (his earlier iterated design) on course-detail. The card row is rebuilt in her class vocabulary with IBM geometry: equal-thirds grid (repeat(3,1fr), clamp gap), all three cards in the shared light tint (navy middle card dropped), one shared clamp(20px,1.62vw,28px) inner margin, description flex-grows so the full-bleed photos align along the card bottoms, shot height clamp(300px,26.6vw,460px), single column with 280px shots at <=900. Images swapped to the IBM-tuned assets (student-mobility / work-placement / global-projects .webp) with their crops: card 1 at 72% 35%, card 3 pinned 2% left to keep the Apple-branded laptop out of frame. Card copy came along with the treatment (ahead of the deferred full copy pass): "Paid placement" title, "run [in different markets]" with the .pending span, "for a year." full stop. The fixed 508x608 card, the --light/--dark modifiers, and the 12px offset-photo inset are gone. Verified: zero overflow 360-1928, seven-width checks green, screenshots refreshed.

### Update, 14 Aug: related-courses photography lands on course-detail

Ajith supplied three card photos (numbered by card position) plus Business Management body copy in chat (authority 1; the copy doc still says "full text needed from design" for that card). Files committed with clean names: `related-accounting-finance.webp` (739x492, accounting desk), `related-mei.jpeg` (670x300, meeting scene), `related-business-management.webp` (628x942, two students at a desk). Default centre crops verified by render at 1728 - all three subjects read cleanly, no object-position overrides needed. The `.img-ph` placeholder CSS is retired from this page (no placeholders remain on course-detail). Flags: (1) cards 1 and 3 arrive pre-darkened while card 2 is bright - tonal mismatch across the row, and the immersion photos above are all bright; Arpitha may intend an overlay treatment, or matched-brightness sources are needed. (2) related-mei.jpeg is 670x300 and upscales ~1.4x in the card - same low-res issue as the homepage MEI card; a higher-res source is wanted for both. Verified: zero overflow 360-1928, seven-width checks green.

### Update, 14 Aug: MEI card darkened to match; tab bar goes single-live; homepage links in

- `related-mei.jpeg` re-baked from the bright source at 0.55 brightness (mean luminance 79.8 vs neighbour card 1's 79.9) - the related row now reads tonally even. Bright original stays in Ajith's Downloads; variants were compared in-card before choosing.
- Sticky tab bar: only Overview is a live link now (href "#", back to top). The other six tabs are inert spans (aria-disabled, no hover brightening, default cursor) because their content will become separate views that don't exist yet - Ajith's call. The in-page anchor ids stay on the headings, so re-enabling a tab is just swapping its span back to an anchor.
- Homepage IBM course card (media + arrow CTA) now links to `course-detail.html`. Note: the homepage no longer references `course-page-ibm.html` anywhere - the old page remains in the repo but is unlinked from the flow.
Verified: tab stickiness and cursor states asserted, homepage click-through navigates, zero overflow 360-1928, seven-width checks green.

### Update, 14 Aug: study/focus cards share the row proportionally

Ajith spotted the focus card collapsing at mid widths: the study card was fixed at 800px, so in the 1281-1728 band every lost pixel came out of the focus card alone (at ~1490 it was down to ~520px). Both cards now flex at their 1728 design ratio (flex-grow 800 vs 728, basis 0), so they shrink together - ratio holds at ~1.087 across the whole band, the 1728 rendering is visually unchanged (796/732 vs the design's 800/728), and the 1280 stack is untouched. Verified across the band and with the full sweeps.

### Update, 14 Aug: deployed live to ncl.urbanmarketingmethods.com

Both pages are live on Hostinger (subdomain `ncl.urbanmarketingmethods.com`, account u467957993, docroot `.../public_html/ncl` - it previously held a 13-Aug deploy of this same project, so replacing it was the intent). The archive carries the complete site state: `index.html`, `course-detail.html`, `course-page-ibm.html` (kept live even though the homepage no longer links to it), `assets/`, `home-assets/` (style.css, script.js, Imagery), plus `robots.txt` (Disallow all) and `.htaccess` (X-Robots-Tag noindex + DirectoryIndex) recreated to preserve the prototype's no-indexing - both now versioned at the repo root since each deploy wipes public_html. Deploy loop per the hostinger-deploy skill: archive > deployStaticWebsite > clearWebsiteCacheV1 > byte-verify. Verified live: all four URLs byte-identical to source; in-browser at 1728 both pages show zero broken images after a lazy-load scroll pass, Derailed loads, no overflow; homepage course card click-through navigates to the live course-detail page.

### Update, 14 Aug: fees band inline padding

Ajith caught the fees intro sitting flush against the navy band edge at mid widths: below 1440 the columns go flex 1 1 0 and fill the band, which had no inline padding of its own (at 1728 the centred fixed columns masked it). The band now carries padding-inline: 40px - unreachable by the centred columns at 1728, so the design frame is unchanged; the stacked <=1100 state keeps its 24px. Verified insets at 1728/1440/1400/1200/1100/768, no overflow anywhere; redeployed live.

### Update, 14 Aug: moved off the subdomain - site lives at urbanmarketingmethods.com/ncl

Ajith didn't want the subdomain. The subdomain's docroot was already `public_html/ncl` of the main domain (which is why both URLs served the same files), so the build never moved - only the vhost went away. Sequence: byte-verified /ncl was serving the latest build; snapshotted the agency-site root files (index.html 39726B, robots.txt 14B, mockups/owis-lp-mockup-1.html 34375B - the complete root per the files API); deleted the ncl subdomain via the API (files survived deletion); fixed course-detail's nav brand from href="/" (which would have landed on the agency site) to index.html; redeployed as a FULL-ROOT archive of urbanmarketingmethods.com (agency files + ncl/). All six URLs byte-verified; noindex correctly scoped to /ncl only (agency root carries no noindex); live click-through confirms card and brand navigation stay inside /ncl.

**Operational note for every future deploy**: with no ncl-scoped vhost, deploying the NCL site means deploying the main domain's ENTIRE public_html - agency site included. Re-snapshot the agency root files first (they may have changed), stage them + ncl/, and deploy to urbanmarketingmethods.com. Deploying an ncl-only archive to the main domain would DELETE the agency site.

Leftover for Ajith: two stale DNS records (ncl A + AAAA) remain in the urbanmarketingmethods.com zone - the API's delete endpoint wouldn't accept a record filter, and unfiltered deletion was not safe to attempt. Harmless (the dead subdomain 403s), removable in hPanel > Domains > DNS zone.

### Update, 14 Aug: closing section redesigned to Ajith's screenshot; CTA identities settled

- **Closing section rebuilt**: left tint column (23%), full-bleed advisor photo (the same how-to-apply-nudge asset the mock uses), and a bottom band of two panels - opaque main panel (alpha 0.95 of tint-lightblue-2) and translucent advisor panel (0.72) over the photo, thin stroke divider, band bottom-anchored with clamp padding. Copy per the screenshot (authority 1): headline is now Option 2 "Start the conversation" (Harsh's open pick, decided by Ajith's mock), body keeps the first sentence only - the pending founding-cohort sentence is dropped per the mock (flagged: it existed as bracketed doc copy); advisor panel reads "Not ready to apply yet?" with the friendly-advisors body from the mock (replaces the doc's "Talk to a course advisor" block); button is a blue "How to apply" (accents-blue via a .cta--blue custom-property override). Band stacks at <=1100. Old advisor-card component removed.
- **CTA identities per Ajith**: homepage hero CTA changed from "Get updates for 2028 admissions" to "Register for 2028 admissions updates" (now matches homepage footer); course-detail footer CTA changed from "Register your interest" to "Register for 2028 admissions updates"; the course-detail sticky-bar CTA stays "Register your interest". CLAUDE.md's cross-page CTA conflict note updated.
Verified: zero overflow 360-1928, seven-width checks green, closing rendered against the mock at 1728/1024/390. Redeployed live (full-root procedure).

### Update, 14 Aug: fees band goes full-bleed

Per Ajith's mock, the "Understand the investment" navy band now spans the full frame width (the Figma design inset it by the 80px wrap padding - overridden on his call). Content aligns to the 1364 grid via padding-inline: max(40px, calc((100% - 1364px)/2)): heading inset 182px at 1728, 40px through the fluid band, 24px stacked. Verified at 1728/1440/1200/768, zero overflow 360-1928, seven-width checks green, redeployed live.

### Update, 14 Aug: whole degree card clickable on the homepage

Clicking anywhere on a course card now follows the card's media link (script.js delegate: non-link clicks inside .course-card trigger the media anchor; real links like the arrow CTA still handle themselves). Animation behaviour untouched - image and arrow button only. Since script.js is shared, the course-detail related cards inherit the same behaviour (harmless: their links are all "#"). Verified: body/title clicks navigate to course-detail.html on the IBM card, CTA still navigates, placeholder cards stay put. Redeployed live.

### Update, 14 Aug: copy alignment resolved by Arpitha's review - one change applied

Arpitha reviewed the 12-flag reconciliation list; Ajith's ruling: apply only flag 1, ignore the rest. Applied: hero H1 gains the doc's leading "A" ("A business degree built for your global career, from India"). Everything else stays as Arpitha built it - her explicit rejections (practice CTA stays "Explore course modules", network heading keeps "and aligned learning", Triple Crown keeps "for global credibility", 1% claim keeps "this triple crown"), her indifferents (study-card intro, why-bullets 2/4, fees "available", benefits wording), and the ambiguous items (immersions heading, benefits) all closed as keep-as-built. Note: her "NCL uses 'work' placement" comment was also set aside by Ajith's ruling - the card keeps "Paid placement" from the earlier IBM-treatment port. The full doc alignment I had staged in the working tree was reverted before this single change; no pending markers were added. The copy-reconciliation thread is CLOSED.

### Update, 14 Aug: who-for aligned to the fees band's 1364 grid

Ajith's screenshot caught the seam: when the fees band moved onto the 1364 grid, the who-for section above kept its centred-columns layout, so its left edge sat ~42px right of the fees heading (and ~46px at his 1512 MacBook width). who-for now uses the same padding formula (max(40px, calc((100% - 1364px)/2)), 24px stacked) with flex-start columns - headings and right columns are pixel-identical to the fees band at 1728/1512/1440/1280/1150 and stacked widths. Verified, deployed.

### Update, 14 Aug: pathway section columns go proportional 60:40

Ajith asked about the pathway ("Expand your world...") column ratio: the image column was fixed 846px (55/45 at 1728) and starved the text column at in-between widths - same pattern as the course-page study/focus cards. Now proportional at his chosen 60:40 (flex-grow 60/40, basis 0): measured exactly 60.0% image share at 1728/1512/1400/1290; stacks below 1280 unchanged (with the flex: 0 0 auto column-context guard). The heading's hard <br> (tuned for the old wider text column) stranded "and" on its own line and was removed - the heading wraps naturally now. Homepage sweep green except the two documented pre-existing image symptoms at small widths (verified identical before/after via stash test). Redeployed live.

### Update, 14 Aug: stale-browser-cache fix (Chrome vs Safari rendering mismatch)

Ajith saw the homepage render correctly in Safari but with old styling in Chrome (oversized "Tackle" heading wrapping, gateway caption misplaced). Fresh-Chromium test against the live site rendered correctly, proving no engine difference: Hostinger serves assets with cache-control: public, max-age=604800, so Ajith's Chrome had pinned a week-old style.css while fetching fresh HTML around it. Fix: the ncl .htaccess now sets Cache-Control: no-cache for html/css/js (etag revalidation = cheap 304s; images keep the long cache). Verified live on both file types; the agency root is untouched (rule scoped to /ncl). One hard refresh clears any browser still holding the old copy; after that, staleness cannot recur.

### Update, 14 Aug: Malaysia campus card recropped

Ajith: the brick building with the crest ran off the right edge of the ncl-global Malaysia card. Measured the source (1400x732): the brick facade occupies x=874-1210 (centre 1042), while the default 50% crop window at the 483px card ends at x~1138 - so the building was genuinely clipped. Now `object-position: 100% center` (inline, per the homepage per-image crop convention): the building is fully in frame at every width, its centre sitting at 59% (1728), 53% (1512), 51% (1440), 43% (1280). Known limit: at stacked widths (<=1100) the card becomes wide and short (1019x404), so cover crops vertically rather than horizontally and horizontal object-position has no effect - the building sits at ~74% there. Fixing that would need a re-baked asset or an art-directed source; not done, since the desktop 3-across row is where the issue was seen. Homepage sweep green (only the two documented pre-existing small-width image symptoms). Deployed.

### Update, 14 Aug: Newcastle UK card top-aligns; image absorbs the slack

Ajith: too much padding above the UK card's image, and its text column ended short of the other two. Cause: `.ncl-global__card--uk` carried `justify-content: center`, so its content floated in the middle of the stretched card - gap above the image, gap below the CTAs. Fix: drop the centring (all three cards now start at their shared 40px padding) and make the UK media `flex: 1 1 auto; min-height: 232px` (img absolutely positioned so object-fit still fills), so the image grows into whatever height the card has spare. Measured: image tops and last-CTA bottoms both align to 0px spread at 1728/1512/1440/1280/1150; UK media grows 232 -> 289-310px depending on width. Stacked layout (<=1100) has no spare height, so the image stays at the 232px minimum - mobile unchanged. Sweep green, deployed.

### Update, 14 Aug: UGC regulatory line removed from the course-page footer

Ajith's instruction: drop "Newcastle University India operates under the University Grants Commission framework governing campuses of foreign universities in India. Degrees are awarded by Newcastle University, United Kingdom." from `course-detail.html`'s footer. Done; the footer now carries the TBH Education disclaimer plus the "TBH Education, August 2026." line only (both protected markers intact, CTA unchanged). Flags: (1) that sentence IS copy-doc content - it appears verbatim in the doc's "Related courses & footer" section, so the doc and page now diverge there; worth deleting in the doc to keep them in sync. (2) It also settles the old cross-page conflict "homepage footer lacks the UGC line" - in the direction of neither page carrying it (that open item is now removed from CLAUDE.md). (3) `course-page-ibm.html` (frozen reference, unlinked but still deployed) still carries the line in its own footer - left as-is since it is no longer iterated; say the word to strip it there too.

### Update, 14 Aug: "A Newcastle legacy built in India" set on one line

Ajith: single line, no comma. The hard <br> and the comma are gone from the markup; the heading box widened from min(640px,100%) to min(800px,100%) because the phrase measures 771px at the 52px top of the clamp and was being forced to wrap by the 640px cap. Measured line counts: one line from 600px viewport upward (the clamp shrinks the type faster than the column narrows); two lines only at 480 and below, where 32px type genuinely needs ~474px against ~350px of available column - left to wrap naturally rather than shrinking the phone type further. Sweep green, deployed.

### Update, 14 Aug: course-card internals - even gaps, aligned meta rules

Ajith: uneven spacing between heading and body across the degree cards (the AI card looked right, the others did not). Cause: `.course-card__body` used `justify-content: space-between`, so a card with less text had its spare height split into BOTH gaps - measured 12 / 28 / 15px title-to-description on the homepage. Fix (applied to `home-assets/style.css` and the inline copy in `course-detail.html`): body drops space-between and the meta row takes `margin-block-start: auto`, so only the meta absorbs slack. While there, made the alignment robust: `.course-card` is now a flex column with the body `flex: 1 1 auto`, so the body fills the stretched card and meta rules line up across the row. Measured after: title-to-description exactly 12px on every card, meta-bottom and image-top spread 0px, on BOTH pages at 1728/1440/1280/1150 (the related-courses row had a 51px meta spread before this - it predated the change; homepage's 1px was coincidence). Stacked widths keep `flex: 0 0 auto` so cards do not collapse (heights 530-540px verified). Sweeps green on both pages, deployed.

### Remaining conflicts needing decision
1. **Employer strip claim.** "A few of the businesses that have hired our graduates" (`.pending`): the India campus has no graduates yet (first intake 2028), so this needs approval or a rewrite.
2. **Career support wording.** Harsh's open comment above ("Adapt language to suit India").

## Not verified / open
- Derailed webfont: RESOLVED 14 Aug — Derailed Bold and Helvetica Neue 300/400/500/700 supplied by Ajith, converted to woff2 where needed, self-hosted in `assets/fonts/`, wired via `@font-face`
- Accreditor card descriptions: logos supplied, wording still pending from the accreditors
- Related-courses photography: no images supplied, three placeholders remain
- Fee values, grade values, eligibility boards, 1% claim, careers-service claims: rendered but pending confirmation as marked

### Update, 15 Aug: design-fixes doc worked through (9 change requests, both pages)

Source: the Drive doc **"Copy of NCL India Design fixes"** (id `11JS-VBia8xWO9dAzkuGSRL9XrpqR0vaV6eq7MLCQYtA`) - Ajith's and Harsh's list, with before/after reference images. Ajith's rulings on the three open questions before starting: placeholder rendered sentence-case, carousel controls moved to match the ref, "View all courses" applied despite the copy-doc divergence. Nothing committed or deployed this session pending his say-so.

**Homepage**

1. **Search field truncating differently in Safari vs Chrome** - root cause found and fixed properly. The fields were sized `width: min(200px, 100%)` / `min(537px, 100%)` inside `.course-search__filters`, a shrink-to-fit flex parent; a percentage against an indefinite width is not resolvable, so both fields silently fell back to the form control's INTRINSIC size, which differs per engine. Measured before: search field 271px in Chromium vs 349px in WebKit at 1728, and the two selects unequal to each other (158/122). Now definite `width: 200px` / `537px` with `max-width: 100%`, plus `min-width: 0` on the wraps and the inputs so they can still shrink below the control's intrinsic floor, `text-overflow: ellipsis`, and `-webkit-appearance: none` on the search decorations. Verified pixel-identical in Chromium and WebKit at twelve widths 390-1728, zero placeholder clipping anywhere, and the fields now land on the design's exact 200/200/537 at 1728 (measured off the doc's own ref image at 197/199/538).
2. **Placeholder** now "Enter search keyword" (was "Enter keyword for subject area or course name"). Note the doc's ref image still shows the old long placeholder - the instruction row overrides it.
3. **"View all 11 courses" to "View all courses"** - retires the hard-coded count open item. Flag: this diverges from `newcastle-india-homepage-copy-final`, which the page has never been reconciled against anyway.
4. **Projects carousel bleeds to the right screen edge.** `.gateway-carousel` takes `margin-inline-end: calc(-1 * var(--section-padding))`, and when stacked (<=1100) also `width: calc(100% + var(--section-padding))`, since a negative margin alone cannot widen a `width: 100%` box. Measured against the ref image: cards now start at x758 (ref 759) and the row runs to the frame edge at 1728, third card clipped exactly as drawn. Side effect that matches the ref rather than fighting it: with the extra 80px in the line the left text column stops absorbing all the shrink and returns to its 640px design width (was 558) - the doc's "text frame on the left is not to be changed" holds, the column is unchanged in content and now correct in width. At 2560 the bleed still stops at the 1728 frame, so nothing hugs the viewport.
5. **Arrows-to-industry-logos gap tightened.** The logo strip reads as a continuation of the section (same breaker background), so `.gateway` takes `padding-bottom: calc(var(--section-padding) / 2)` - 40px here plus the strip's own 60px gives 102px measured, against 101.3px measured off the ref image. Controls also move from centred to `justify-content: flex-start`, left-aligned under the first card per the ref (Ajith: "match the doc").

**Both pages**

6. **Primary CTA text not optically centred.** The boxes were never wrong: label line-box and icon box both measure dead-centre in the 48px button, in both engines, at every width. The defect is optical. Helvetica Neue Medium's line box is asymmetric (hhea ascent .714em, descent .191em, cap height .700em read straight from `helveticaneue-medium.woff2`), so centring the box geometrically still leaves the visible cap band high by `cap/2 - (ascent - descent)/2 = .0885em` - the descender space below the baseline is dead space the eye does not count. New token `--cta-optical-shift: 0.0885em` nudges the label down by exactly that; the arrow already measured centred and is untouched, so the two now agree. Applied to `.cta__label` and `.site-footer__cta > span:first-child` on both pages, i.e. all five primary CTAs (homepage hero and footer, course-page sticky bar, closing blue "How to apply", course footer). Verified analytically from DOM geometry plus font metrics: cap-band centre and icon centre both land on the button centre to 0.00px, in Chromium and WebKit, at 1728 and 1440. Font family, size and weight untouched, per the instruction.

**Course page**

7. **Related-card meta wrapping to two lines.** The inline `.course-card__meta-list` had drifted from `style.css` - it carried `flex-wrap: wrap`, `gap: 4px 8px` and an `li { white-space: nowrap }` guard. But that guard was masking a COPY divergence, not a styling one: the cards read "Newcastle Business School | BSc Honours | 3 years", which needs 462px on one line against the 384px available inside a 428px card, while the homepage's own IBM card reads "Business School | BSc Honours | 3 years" and needs 364px. So the fix is both halves of "same as the homepage": the meta rules are now byte-identical to `style.css`, and the school label is trimmed to "Business School" on all three cards. Result measured at eleven widths: the two pages' cards are now identical in width AND line count at every width. Widening the related row to the homepage's 1568 was rejected - it would break the 1364 grid the fees and who-for bands were aligned to on 14 Aug. Residual: both pages still wrap to two lines at ~1150 and ~390, which is pre-existing homepage behaviour now shared exactly; not "fixed" because diverging from the homepage is the opposite of what was asked.

**From Harsh**

8. **Progressive scroll removed on both pages.** The `.reveal` IntersectionObserver is gone from `script.js`, the `.reveal` / `.reveal-group` / per-card override CSS is gone from `style.css` and course-detail's inline block, and all 50 `reveal` / `reveal-group` classes are stripped from the two pages' markup. Checked before removing: the four overlay cards' base opacity and centring transforms (entrepreneurship .8, alumni-uk .9, careers `translateY(-50%)`, india-campus `translate(-50%,-50%)`) all live in their own component rules, which the reveal end-states merely duplicated - so nothing was lost. Bonus: this also removes a long-standing testing hazard, since elements that never intersected during a scripted scroll used to measure 28px low and transparent.
9. **Entrepreneurship image bleeds full width and height.** The 80px breaker bands above and below the image (the red arrows in Harsh's ref) are gone: `.entrepreneurship` drops its fixed 792px height, and `.entrepreneurship__media` goes from absolute-at-top-80 to relative, so the image sizes the section. Measured at 1728-1100: section height 632 = media height 632, 0px above, 0px below. The image keeps its established crop (rows 495-1127 of the 1152px render) rather than being re-derived through `object-position`. Stacked (<=900) the image also now bleeds to the section top (its 40px margin is gone).
10. **Entrepreneurship text frame top-aligned and hugging.** `.entrepreneurship__card` drops `height: 528px` and `.entrepreneurship__body` drops `margin-top: auto` - that `auto` was the "justification" in the request, pushing the body to the card bottom and opening the gap Harsh arrowed. Text now runs heading, 24px, body, 24px, CTA rule from the top, and the card is 483px at 1728 instead of a fixed 528, ending clear of the image bottom. Card top moved 184 to 104 to hold its former offset from the image top now that the 80px band above is gone.

**Verification** (all clean, nothing outstanding): zero horizontal overflow at every width 360-1928 in 4px steps on BOTH pages in BOTH engines, plus 2560 and 3440; seven-width checks in both engines for broken images (after a lazy-load scroll pass), all five font faces, every in-page anchor resolving, and console errors; carousel next/prev scroll and page label; pathway accordion; whole-card click-through; course-page mod-card focus expand; sticky tab bar and its six inert tabs. Screenshots refreshed at the seven widths for both pages. The only images still reporting broken are `Newcastle-University-Image-Gallery-6.jpg 1.webp` (<=1024) and `business-open-day-delegates.jpg` (<=768) - confirmed byte-for-byte pre-existing by re-running the check against a stashed tree, and already documented as symptoms of the layered sections wanting a designed mobile pass.

**Flags for Ajith**
- "View all courses" and the trimmed "Business School" are both copy changes made on the doc's instruction; neither is reflected in the copy docs yet.
- The doc's ref image for the homepage search bar still carries the old long placeholder, so the design file wants updating too (same class of problem as the stale footer export already logged for Arpitha).
- The carousel bleed and the left-aligned controls are a divergence from Arpitha's centred-controls component; logged for her in `design-notes-for-arpitha.md`.

**Deployed 15 Aug** (full-root procedure, per the operational note above). Agency root re-snapshotted fresh before staging and confirmed unchanged from the 14 Aug snapshot (index.html 39726B, robots.txt 14B, mockups/owis-lp-mockup-1.html 34375B). Staged tree diffed against a recursive listing of the live `ncl/` first: 126 live files, 126 staged, **zero files that would have been deleted**. Sixteen tracked-but-unreferenced duplicate logo PNGs (`home-assets/Imagery/{Homepage immagery,Logo}/Section/Container/*.png`) were excluded - they are in git, referenced by neither page, and have never been deployed. Byte-verified live afterwards: all four NCL URLs plus the agency root, its mockup and its robots.txt. Headers still correctly scoped - `X-Robots-Tag: noindex` on /ncl only, none on the agency root, `Cache-Control: no-cache` on the ncl assets. Live in-browser at 1728/1512/390 in both Chromium and WebKit: no broken images beyond the two documented ones, Derailed loads, no overflow, no console errors, zero `.reveal` classes remaining, CTA optical shift applied.

### Update, 15 Aug: entrepreneurship crop lowered so the student's face is not cut

Ajith spotted the section frame slicing straight through the foreground student's glasses. `.entrepreneurship__image` is an oversized absolutely-positioned image (a 632px window onto a 1152px render), so `top` is the crop handle; it moves -495 to **-370**, showing rows 370-1002. Her hair now sits above her face in frame and the man's face comes in too. Chosen against -340/-300/-282, which clear her head by more but slide her face behind the 80%-opaque card so she reads as a dark shape rather than a person - one framing problem traded for another. Measurement note for anyone re-deriving this: a dark-pixel scan puts her hair mass at render row 282, but a cut through *hair* reads as framing; it is the cut through the glasses at row ~495 that looked wrong, so the target is clearing the face plus some hair, not the whole head. Verified the image still fully covers the band at every width in both engines (220px+ slack below), no overflow, and the stacked layout is untouched (the image is `position: static` there, so `top` does not apply). Screenshots refreshed, deployed and byte-verified live (full-root procedure, agency root re-snapshotted and unchanged).

### Update, 15 Aug (later): logo-strip spacing, UK card link dropped, entrepreneurship bleed reverted

Three changes from Ajith, all homepage, all verified in Chromium and WebKit.

**Industry-logo strip spacing, to exact values.** "Spacing between nav arrows and industry logos should be 40px, industry logos container has a padding of 12px, and is a progressive part of the section. The spacing after logos should be 80px." Built as: `.gateway` `padding-bottom: 40px` (this IS the arrows-to-container gap, since the strip is a continuation of the section and carries no top padding of its own), `.trust__row` `padding: 12px`, `.trust` `padding-block-end: 80px` running to where the breaker background ends and `.pathway`'s tint begins. Measured 40 / 12 / 80 exactly, both engines, every width 390-1728. One non-obvious detail: a plain `padding: 12px` on the row would also push the logos 12px inward horizontally, breaking their alignment with the heading above (the design ref has "Industry Partners" flush on the 80px page margin), so `.trust`'s inline padding is `calc(var(--section-padding) - 12px)` and the two add back to the standard margin. Verified the row's content box is byte-identical to before at every width - nothing moved horizontally. Interpretation flagged to Ajith: the 40 and 80 are measured to the container's edges with the 12px inside it, so arrows-to-first-logo is 40+12 and last-logo-to-tint is 12+80.

**UK campus card: "Our Research Excellence" removed.** No CSS was needed for the resize - the card's media is already `flex: 1 1 auto` from the 14 Aug pass, so dropping the link handed it the freed 49px automatically: the image went 297 to 346px at 1728 (310 to 355 at 1440). The 14 Aug invariants still hold exactly - image tops level and last CTAs level, 0px spread, every width, both engines; stacked (<=1100) still falls back to the 232px minimum. It stops 58px short of the other two cards' 404px and that is the floor, not unused slack: the UK description runs ~206px against Singapore's ~148px, so the card is already exactly full. Forcing 404px was built and rendered for comparison, then rejected - it stretches the row 58px taller and dumps the space inside the light cards (Singapore's body-to-CTA gap 76 to 134px, Malaysia's 24 to 82px), trading one visible mismatch for two larger voids. Offered to Ajith as a one-line change if he wants exact parity, along with the cheaper option of trimming the UK description by a line or two (~52px would take the image to ~398px with no layout change).

**Entrepreneurship full bleed reverted.** Ajith: "I would like the padding / spacing exactly like before." The 80px breaker bands above and below the image are back, restored to the pre-15-Aug values (`height: 792px`, media absolute at `top: 80px`, 632px tall, card at `top: 184px`, and the <=900 block's `height: auto` / `position: static` / `margin-top: 40px`). Verified against the geometry of commit 1c0058a: section 792, media 632, 80 above, 80 below, card 104px from the image top, and the stacked values all identical. Measurement note - the old build reported the card at 132px from the image top, which is 104 plus the 28px `.reveal` transform that had not fired in the scripted scroll; re-measuring the original with the reveal applied gives 104, matching. Kept deliberately (Harsh's separate instruction, not part of what was reverted): the card's text stays top-aligned and the card still hugs its content (~483px at 1728, not a fixed 528). Also kept: the image's `-370px` crop from Ajith's face-framing fix - the band is still 632px, so that framing is unchanged.

Verified across all three: zero horizontal overflow at every width 360-1928 in 4px steps in BOTH engines, plus 2560 and 3440; seven-width image, font, anchor and console checks; the entrepreneurship image still fully covers its band at every width. Screenshots refreshed.

### Update, 15 Aug (later): prototype badge, accreditations-career seam, closing band geometry

Four changes, all verified in Chromium and WebKit.

**Prototype marker redesigned.** The plain 12px "Prototype" word in the nav is replaced by an outlined uppercase badge, and - since the footer previously carried no prototype marker at all - the same badge is added to both pages' footers beside the logo lockup (`.site-footer__brand-group`, mirroring `.nav__brand-group`). Ajith supplied a component-extraction JSON from the Figma "Dark Nav Bar" component confirming the type spec exactly as independently measured off the 3x nav/footer exports: Helvetica Neue Medium 20/20, letter-spacing 24%, `#FBFBFB`, 196x52 box with a 10px radius. `text-indent: 0.24em` cancels the trailing space letter-spacing leaves after the last glyph. Building at the full fixed size first broke the layout - `.nav__actions` overflowed 1104-1156px and the unshrinkable brand group overflowed 360-364px on course-detail - so padding and radius are in `em` and the font-size is one `clamp(12px, 1.157vw, 20px)`, giving the exact 196x52 design box at 1728+ and scaling the whole badge down below it. Verified against the Figma spec: box, ink dimensions, weight, letter-spacing and colour all match on all four instances (nav/footer x 2 pages), both engines. Zero overflow 360-1928 in 4px steps after the fix. Side effect accepted: the wider brand group pushes the nav's centre links ~73px right at 1728/1440 (space-between layout) - the Figma export's own link position sits between the old and new values, so the shift is in the right direction.

**Accreditations-to-career seam closed, career band full-bleed.** Two related fixes from screenshots Ajith sent: (1) the visible gap between the grey accreditor bar and the blue "Career directions" card is gone - `.career-pathways-wrap` takes `margin-block-start: -24px` to cancel the parent `.accreditations` section's flex gap for that one seam, leaving the heading-to-bar 24px above untouched; (2) the card's width now matches the accreditor bar exactly - the wrap's 80px inline padding is removed so the card runs 0-1728 full-bleed like the bar, with the card's own inline padding keeping its content on the grid. Verified: the two containers are pixel-identical at nine widths, both engines.

**Closing/admissions band: 668px frames, 98% opacity, symmetric alignment.** Three changes to `.closing`: both text panels are fixed at the design's 668px (`flex: 0 1 668px`, replacing an even flex-split that gave 682/683px inside a 1364px band); both panel backgrounds are `rgba(206,232,247,0.98)` (main was 0.95, advisor was a deliberately translucent 0.72 - now equal and near-solid); and the section's inline padding is `max(var(--section-padding), calc((100% - 1336px)/2))`, which centres the 2x668px band symmetrically - 196px each side at 1728, 0px left/right asymmetry measured at every width 390-1728 in both engines (the old band hugged the left margin, leaving 80px left / 284px right). Below ~1496px the padding floors at the section token and both frames shrink together, holding parity; the <=1100 stacked layout is untouched.

Verified across all four: zero horizontal overflow 360-1928 in 4px steps, both pages, both engines; seven-width image/font/anchor/console checks; both pages carry exactly 2 prototype badges at every width. Screenshots refreshed.

### Update, 15 Aug (later): four pixelated card images replaced (Arpitha's `new-` drops)

Ajith flagged pixelated card imagery. Four replacement images from Arpitha's Drive folder (`new-cousecard1`, `new-coursecard2`, `new-internationalstudy.jpg`, `new-globalprojects`) applied to five references. Mapping confirmed with Ajith - on the course page's related row he chose "follow the courses" (keep each course consistent across pages) over literal card positions:

- **Homepage card 1 (MEI)** `course-mei.jpeg` (670x300, pixelated) -> `course-mei.webp` (new-coursecard1, businesswoman on the phone), `object-position: 30% center` (kept - subject sits left-of-centre, workspace context on the right).
- **Homepage card 2 (IBM)** `course-ibm.jpeg` -> `course-ibm.webp` (new-coursecard2, handshake outside a corporate building - reads as international business), source 1728x1151 resized to 1000w, `object-position: 45% center` (was `center`; centres both figures with the handshake, keeps heads off the edges).
- **Course page related MEI card** `related-mei.jpeg` (670x300, pixelated) -> `related-mei.webp` (same new-coursecard1 bytes as the homepage MEI card, so MEI is now identical across both pages), added `object-position: 30% center`. Accounting & Finance and Business Management related cards left untouched (already high-res).
- **Immersion "International study"** -> new file `assets/img/immersion-international-study.webp` (new-internationalstudy, diverse study group in a library), source 2560x1707 resized to 1008w, crop `object-position: center` (was `72% 35%`).
- **Immersion "Short-term global projects"** -> new file `assets/img/immersion-global-projects.webp` (new-globalprojects, three colleagues in a meeting), 596x335 native, crop `object-position: 40% center` (was `2% center`; keeps the speaking/listening pair in frame). Alt text on both immersion images updated to match the new content.

Why new filenames for the immersions rather than overwriting `student-mobility.webp` / `global-projects.webp`: the frozen reference page `course-page-ibm.html` still references those two files, so overwriting them in place would have silently changed that page too - out of scope. The two originals are untouched; only `course-detail.html`'s src attributes moved to the new files.

Old JPEGs removed (fully unreferenced after the swap): `course-mei.jpeg`, `course-ibm.jpeg`, `related-mei.jpeg`. All new files are webp, re-encoded q82: course-mei/related-mei 38KB, course-ibm 40KB, international-study 72KB, global-projects 24KB (the 1.8MB new-coursecard2 source was cut to 40KB with no visible loss at the card's display size).

Crops derived by simulating object-fit cover in the exact card boxes (course cards 496x424 / related 428x424; immersions 504x460) across candidate X values, then confirmed in-browser. All four images fill the box vertically at design width, so only X was tuned. Verified: five new images decode (naturalWidth>0) on both pages; zero horizontal overflow at 1728 and 390; rendered crops checked at 1728 and stacked 390. The only "broken" images reported are the pre-existing layered-section lazy-load artifacts (e.g. `work-placement.webp`, unchanged, flags alongside them), documented earlier. `course-page-ibm.html` immersion images confirmed unchanged. No layout, copy, or other imagery touched.

**Deployed 15 Aug** (full-root procedure). Agency root re-snapshotted fresh and byte-verified unchanged (index.html 39726B, robots.txt 14B, mockups/owis-lp-mockup-1.html 34375B). Staged ncl/ built to match the live 126-file listing with exactly the -3 jpeg / +5 webp delta -> 128 files; per-directory counts cross-checked against live (zero unintended deletions). Archive 131 files (128 ncl + 3 agency). Byte-verified live afterwards: all 5 new images 200 and byte-identical to local; the 3 old jpegs now 404; agency root, its `/`, robots.txt and mockup all byte-identical to the snapshot; X-Robots-Tag noindex still scoped to /ncl only, none on the agency root.

### Update, 15 Aug (later): global-projects immersion image upscaled in-house and redeployed

Ajith: source a higher-res global-projects image myself rather than wait on Arpitha. `new-globalprojects` (596×335, soft in the ~504×460 card) was super-resolved with OpenCV `dnn_superres` EDSR x4 (596×335 -> 2384×1340), downscaled Lanczos to 1640×922 with a mild unsharp mask, re-encoded webp q86 (90KB). Before/after crop at the card's 2x display confirmed a clear sharpness gain (hair, faces, shirt texture, background) with no artefacts. Same filename `assets/img/immersion-global-projects.webp`, so course-detail.html is unchanged and course-page-ibm.html (uses `global-projects.webp`) is unaffected. Deployed via the full-root procedure: agency root re-verified unchanged (index.html 39726B), staged ncl/ 128 files, archive 131. Byte-verified live: image now 1640×922, 90544B byte-identical to local; agency `/` still 39726B; the other four new images still 200. `opencv-contrib-python` added to the venv; the EDSR_x4.pb model lives in the session scratchpad (not committed).

### Update, 15 Aug (later): Paid placement immersion image upscaled too

After a resolution audit of the un-replaced card images (homepage AI 701x438, related Accounting 739x492 and Business Management 628x942 all sharp at 1x display; only mildly soft at 2x), the one genuine sub-1x case was Paid placement's `work-placement.webp` (678x452, upscales 1.02x even at 1x - same resolution as the old IBM card). On Ajith's go-ahead it was EDSR x4 upscaled (678x452 -> 2712x1808) and downscaled to 1410x940, webp q86 (100KB), following the global-projects recipe. Written to a NEW file `assets/img/immersion-work-placement.webp` and referenced only from course-detail.html, so `work-placement.webp` stays intact for the frozen `course-page-ibm.html` (consistent with how the other two course-page immersion images were renamed). course-detail's immersion row is now all `immersion-*.webp`. Deployed full-root: staged ncl/ 129 files, archive 132, agency root re-verified 39726B. Byte-verified live: new image 1410x940 (103100B), course-detail refs it, ibm page's work-placement.webp still 200, agency `/` still 39726B. The three still-original card images (AI, Accounting, Business Management) were left as-is - sharp at standard display, not pixelated.

### Update, 15 Aug (later): related-courses cards widened to the homepage 496px card

Per the 15 Aug card-spacing doc (654h x 496w card, 424 image + 230 text, 12px internal gaps), applied to "image cards on both pages". Audit found the HOMEPAGE course cards already conform exactly (496x654, body 230, title->caption 12px, meta bottom-aligned) - the doc's "current" screenshot predates the 14 Aug flex fix and no longer exists. The COURSE-DETAIL related cards did not: at 428px width (three cards on the 1364 grid) descriptions wrapped an extra line, stretching the row to 428x680 / body 257. Fix (Ajith's call, option 1): `.related-courses__intro` and `.related-courses__row` width 1364 -> 1568 (3x496 + 2x40 gap), so cards reach their 496px max-width and become exactly 496x654 / body 230, matching the homepage. Heading widened with the row so it stays aligned with the cards at x80. Deliberate tradeoff (approved): the related section now runs wider than the 1364/1336 fees/who-for/closing bands - reverses the 14 Aug "keep related row at 1364" decision for this section only. Verified both engines: cards 496x654, meta single-line (the 428 width was why it had been tight), title->caption 12px, meta bottom-aligned (MEI 12, others 44); zero horizontal overflow 360-1928 in 16px steps in Chromium and WebKit; <=1100 stack unaffected (cards full-width); no broken images, all fonts load, no console errors. Homepage untouched. Backup branch `backup/pre-related-496` at d868bae before the change; reviewed by Ajith before commit.

### Update, 15 Aug (later): course-card meta kept to one line in the narrow bands

Ajith flagged the AI card's meta ("School of Computing | BSc Honours | 3 years") wrapping to two lines at some widths - the longest school label doesn't fit once the 3-up cards get narrow. Pre-existing homepage behaviour (documented residual), not from the related-card widening. Two narrow bands were affected on BOTH pages (card widths are identical at a given viewport): the 3-up desktop band 1101-1400px (cards ~306-397px) and the stacked phone band <=440px (full-width card ~320-399px). Fix (Ajith: "keep 3-up, shrink meta", plus fix mobile): a scoped meta font-size clamp in each band, capped at the normal body size and floored at 11px, with `white-space: nowrap` on the items so they never break mid-word - nowrap is scoped to the bands so widths that already fit are untouched. Desktop band `clamp(11px, calc(1.55vw - 5.5px), var(--text-body-size))`; mobile band `clamp(11px, calc(5.625vw - 7.75px), var(--text-body-size))`. Same rules in home-assets/style.css and course-detail.html inline. Verified both engines: meta single-line with no clipping and no page overflow across 320-460 and 1101-1400 in 5-10px steps; full overflow sweep 360-1928 (16px) clean on both pages; meta returns to normal size and one line outside the bands (768/1024/1450/1728). Meta reads a little smaller than the description inside the bands (down to ~12px), which is the accepted tradeoff for keeping 3-up and one line.
