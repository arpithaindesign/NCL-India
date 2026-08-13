# Design notes for Arpitha — course page build
From the UMM build session, 14 August 2026. These are the points we deliberately did NOT change in the build because they live at mock level; the page currently follows your exports faithfully. Raise, rule on, or reject as you see fit.

## Immersion cards (International study / Paid placement / Short-term global projects)

1. **Internal alignment.** Each card carries three left edges: the card edge, the text at ~12px, and the photo at ~48px. Nothing inside the card aligns with anything else, and because the photo is flush right and bottom, the inset exists only on one side, so it can read as accidental rather than as an offset-frame motif. Suggestion: either align text and photo to one shared inner margin, or push the text inset to match the photo's 48px so the offset reads deliberate. We built the two-edge treatment as per the mock.

2. **Emphasis logic.** The navy middle card strongly signals "flagship", but nothing else supports the emphasis: no tag, no CTA, same body structure as its neighbours. If Paid placement is the hero route, consider a supporting signal; if the three routes are equal, consider tint for all three.

3. **Art direction on the photos.** The human scale jumps card to card (waist-up centre, full scene right, three-quarter left), which keeps the row from reading as a set. A consistent framing distance across the three would help. In the build we adjusted crop focus with CSS (`object-position`) as a stopgap: card 1 now crops toward the student rather than the staircase, card 3 crops left.

4. **Trademark in card 3.** The supplied `global projects.webp` shows a laptop with a visible Apple logo. We cropped it out of view in the build, but the logo is still in the source file; a cleared or retouched image would be safer for a live page.

## Carried over from earlier (also logged in build-report.md)

5. **Footer export copy.** `Footer.png` still carries the TBH Education prototype disclaimer and the "Register for 2028 admissions updates" CTA. The build uses the locked copy (UGC regulatory line, "Register your interest"); please update the design file so the old footer doesn't get reapplied.

6. **Tab bar export typo.** The tab-bar component export spells the CTA "Regsiter your interest". Build uses "Register your interest" per the copy doc.

7. **Logo asset.** "Prototype" was set into the logo lockup next to "India campus". We erased it from the build's copy of the asset (original preserved in `design-refs/logo-original-with-prototype.png`); the Drive source still contains it.
