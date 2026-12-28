# Craft pass: 20 high-craft transitions

AI-built pages tend to ship with no motion, or with one generic fade. These 20 patterns add feedback and polish, but only where you ask for them. Use the ones that serve a real moment on the page.

## Defaults for every transition

- **Timing:** small UI feedback 120 to 200 ms; elements entering 200 to 320 ms; exits about 30% faster than entrances.
- **Easing:** enter with ease-out `cubic-bezier(0.22, 1, 0.36, 1)`; exit with ease-in `cubic-bezier(0.4, 0, 1, 1)`; springy overshoot `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- **Animate cheap properties:** `transform`, `opacity` and `filter`. Avoid animating width, height, top or left, which cause layout shift and jank.
- **Reduced motion:** wrap motion in `@media (prefers-reduced-motion: no-preference)`, or remove it under `reduce`. With reduced motion, jump to the end state.
- **Never block input:** the user can click, type or leave during any animation.
- **Scope it:** on a GHL page, prefix selectors with the custom code block's class. Add no library without approval.

## The 20

| # | Transition | Use it for | How to build it |
|---|---|---|---|
| 1 | 3D tilt | A hero card, product card or pricing card | Parent `perspective: 800px`; on pointer move set `rotateX`/`rotateY` up to about 8 degrees from the cursor position; ease back to flat on leave. Skip on touch devices. |
| 2 | Number pop-in | Stats, prices, counters | Split digits into spans; animate each from `translateY(0.4em)` and `opacity: 0`, with a 30 to 40 ms `animation-delay` step per digit. |
| 3 | Text state swap | A button or status that changes ("Send" to "Sent", "Transaction completed") | Stack both labels in one cell (CSS grid); cross-fade with a 4 to 6 px vertical slide; keep the container width stable. |
| 4 | Confetti burst | A real success: booking made, form sent, publish | 20 to 40 small absolutely positioned particles from the button center, random angle and distance, fade out in about 700 ms, then removed from the DOM. Once per success, never on load. |
| 5 | Gooey reveal | A plus button that opens into several action icons | SVG filter `feGaussianBlur` plus `feColorMatrix` alpha threshold on the group; icons translate out from behind the plus so they appear to melt apart. |
| 6 | Icon swap | Play and pause, menu and close, copy and check | Both icons in one spot; outgoing scales to 0.6 and fades with a slight rotate, incoming does the reverse; about 160 ms. |
| 7 | Success check | Confirming a saved or sent state | SVG checkmark path animated with `stroke-dasharray` and `stroke-dashoffset` to draw itself, inside a circle that scales in first. |
| 8 | Avatar group hover | A row of team or customer avatars | Overlapping avatars spread apart on hover (`translateX` per index), and the hovered one lifts slightly. |
| 9 | Card stack hover | Testimonials, case studies, plans | Stacked cards fan out on hover with spring easing; the top card lifts with a deeper shadow. |
| 10 | Error shake | Invalid email or wrong input | `translateX` keyframes 0, -6, 6, -4, 4, 0 px over about 300 ms, plus a red border and an error message linked with `aria-describedby`. Do not rely on motion alone. |
| 11 | Input clear dissolve | The clear (x) button in a search or text field | Text fades out with a slight blur (`filter: blur(4px)`) over about 180 ms before the value empties; focus stays in the field. |
| 12 | Skeleton cross-fade | Loading a profile, list or card | Skeleton shimmer while loading, then cross-fade to real content in the same box so nothing jumps. Reserve the final size up front. |
| 13 | Text reveal | A greeting or headline ("Morning, Charles") | Wrap words in spans inside a clipping mask; slide each up from below with a 40 to 60 ms stagger. Screen readers get the whole sentence at once. |
| 14 | Shimmer text | A busy state ("Searching the web", "Thinking") | Moving gradient on the text with `background-clip: text` over about 1.6 s, looping only while the work is running. |
| 15 | Edge glow | Focusing an AI input or highlighting a live card | Animated `conic-gradient` border with `@property` angle rotation, soft and slow (4 to 6 s), shown only while active. |
| 16 | Morphing dropdown | A button that opens a menu | The menu grows out of the button: scale from the button's origin (FLIP), or use the View Transitions API where supported. Content fades in after the shape settles. |
| 17 | Toast in and out | Notifications | Slide and fade in over about 240 ms, out over about 160 ms. Leaving faster than arriving feels responsive. Pause dismissal on hover and focus. |
| 18 | Like with particles | Like, favorite or save buttons | Heart scales 1 to 1.25 to 1 with spring easing; 6 to 8 tiny dots scatter radially and fade. Toggle `aria-pressed`. |
| 19 | Learn-more arrow | Text links and secondary calls to action | On hover the arrow moves 3 to 4 px right and an underline grows from the left. |
| 20 | Self-drawing checkbox | Checklists, consent boxes, to-dos | Native checkbox kept for accessibility (visually hidden); a custom SVG tick draws in with `stroke-dashoffset` when checked. |

## Choosing well

- **First view:** text reveal (13) or number pop-in (2), once. Never on every scroll.
- **Main action:** text state swap (3), then success check (7) or confetti (4) on a confirmed success only.
- **Forms:** error shake (10), input clear (11), self-drawing checkbox (20).
- **Waiting:** skeleton cross-fade (12) and shimmer text (14), never a bare spinner over blank space.
- **Hover-only effects (1, 8, 9, 19)** need a tap or focus equivalent, or they must be purely decorative.

## Checks before you report

- [ ] Works at 320 px, 375 px, tablet and desktop with no sideways scroll.
- [ ] With reduced motion on, every element shows its final state instantly.
- [ ] Keyboard: everything reachable, the focus ring visible, no focus trap.
- [ ] No layout shift when animations start or end.
- [ ] Animations stop when off-screen or idle (no endless loops burning battery).
- [ ] Nothing delays the main call to action.
