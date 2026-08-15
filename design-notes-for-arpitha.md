# Design notes for Arpitha — course page build
From the UMM build session, 14 August 2026. These are the points we deliberately did NOT change in the build because they live at mock level; the page currently follows your exports faithfully. Raise, rule on, or reject as you see fit.

## Immersion cards (International study / Paid placement / Short-term global projects)

1. **Internal alignment.** Each card in the mock carries three left edges: the card edge, the text at ~12px, and the photo at ~48px, with the photo flush right and bottom, so the inset exists on one side only. **Update 14 Aug: at Ajith's request the build now diverges from the mock here** — one shared 28px inner margin for all text, photos full-bleed to the card edges. Review the live page and either ratify or propose the offset treatment with a consistent internal grid.

2. **Emphasis logic.** The mock's navy middle card signals "flagship", but nothing supports the emphasis: no tag, no CTA, same body structure. **Update 14 Aug: the build now renders all three cards in tint, equal emphasis, per Ajith.** If Paid placement should be the hero route, it needs a supporting signal (tag or CTA) plus the navy back.

3. **Art direction on the photos.** The human scale jumps card to card (waist-up centre, full scene right, three-quarter left), which keeps the row from reading as a set. A consistent framing distance across the three would help. In the build we adjusted crop focus with CSS (`object-position`) as a stopgap: card 1 now crops toward the student rather than the staircase, card 3 crops left.

4. **Trademark in card 3.** The supplied `global projects.webp` shows a laptop with a visible Apple logo. We cropped it out of view in the build, but the logo is still in the source file; a cleared or retouched image would be safer for a live page. **Update 15 Aug: no longer applies to the live course page** — card 3's image was swapped to your new `new-globalprojects` drop (see point 12). The note stands only for the frozen `course-page-ibm.html`, which still uses the original `global-projects.webp`.

## Carried over from earlier (also logged in build-report.md)

5. **Footer export copy.** `Footer.png` still carries the TBH Education prototype disclaimer and the "Register for 2028 admissions updates" CTA. The build uses the locked copy (UGC regulatory line, "Register your interest"); please update the design file so the old footer doesn't get reapplied.

6. **Tab bar export typo.** The tab-bar component export spells the CTA "Regsiter your interest". Build uses "Register your interest" per the copy doc.

7. **Logo asset.** "Prototype" is set into the logo lockup next to "India campus" and now ships intentionally — Harsh wants the tag kept (14 Aug). A tag-free version is parked in `design-refs/logo-no-prototype.png` for the day the site formally drops prototype status.

## Course-detail sticky tab bar: row widened beyond the 1364 grid

The Figma tab-bar row is 1364px, but seven tabs plus the "Register your interest" CTA need ~1420px at design spacing — at 1364 the CTA covered the Admissions tab. The built page lets the row size to its content (~1458px, centred); every tab keeps the 12/24 padding and the CTA its design size. Same root cause as the earlier in-page-nav note on the first course page ("Register your interest" is wider than the mock's "Apply now"). Happy to instead tighten tab padding or shorten the CTA label if you prefer the row held at 1364.

## Homepage projects carousel and controls (15 Aug)

From Ajith's and Harsh's design-fixes list, built and now live in the page:

8. **Carousel bleeds to the right frame edge.** The projects row no longer stops at the section's 80px right margin - it runs to the edge of the frame so cards clip at the screen edge, per the reference image in the fixes doc. The left text column is untouched in content; it does return to its intended 640px width, because it had been absorbing all of the row's shrink.

9. **Carousel controls are left-aligned** under the first card, not centred under the row as your component has them. Ajith's call, matching the same reference image. Say if you would rather keep them centred.

10. **Search-bar placeholder** is now "Enter search keyword". The homepage design still shows "Enter keyword for subject area or course name" - worth updating the file so the long version does not get reapplied. (Same class of problem as the stale footer export in point 5.)

11. **Primary CTA labels carry a .0885em optical nudge.** Geometric centring left the visible cap band high in the button, because Helvetica Neue Medium's line box is asymmetric (ascent .714em vs descent .191em against a .700em cap height). The nudge centres the cap band, level with the arrow. No font characteristics changed. If your Figma buttons are set with the same line height, they will show the same optical lift.

## Card imagery swapped to your `new-` drops (15 Aug)

Your four `new-` images (folder `1JIGGMBqCKabejRsILPKIe1RKDpOkA0ZS`) replaced the pixelated card images and are now live. Mapping: `new-cousecard1` → homepage MEI card + course-page related MEI card; `new-coursecard2` → homepage IBM card; `new-internationalstudy` → immersion "International study"; `new-globalprojects` → immersion "Short-term global projects". Crops set per image via `object-position`; the two oversized sources were resized to ~2x display width and re-encoded webp for weight.

12. **Higher-res "Short-term global projects" — resolved locally 15 Aug.** `new-globalprojects` was only 596×335 and rendered soft in the card (displays up to ~504×460, larger on high-res screens). On Ajith's instruction it was upscaled in-house via EDSR x4 super-resolution to 1640×922 and is now live — noticeably sharper, no artefacts. A native high-resolution original from you would still be marginally preferable to an AI upscale if one exists, but this is no longer blocking. (`new-cousecard1` at 732×366 is the next-smallest if a larger original is easy.)
