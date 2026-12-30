# Night work log

All choices below await approval.

## 2026-12-30: M2 header, menu and footer

Branch: `night/2026-12-30`.

| Choice | Why | Verified |
|---|---|---|
| Drawer and mobile menu use the native `<dialog>` element | Focus containment, Escape, focus return and backdrop without a dependency | Headless Chromium |
| Desktop layout starts at 56.25rem (900px at default text size); below it the mobile bar is used | The desktop header does not fit below it; a larger browser font gets the mobile layout | No overlap at 900, 1024, 1100, 1200 |
| Between 900 and 1099px the nav links are not centred and gaps are smaller | Centred links would overlap the tools | Same as above |
| The header folds into the floating button after 80px of scroll | Value taken as a starting point, adjust after trying it | Headless Chromium |
| Schibsted Grotesk 800 added through the Astro font provider (self-hosted, no new package) | Source font of the dotted wordmark | Canvas rendered |
| Wordmark entrance animation plays in the header and mobile bar only, not in the drawer and menu | A replay on every opening delays reading | Not tested automatically |
| Language change waits 350ms for the switch animation, then loads the other page | Matches the approved switch motion | Page is kept across languages |
| Dot animations capped at about 30 frames per second; with reduced motion they redraw only on colour change | Lower CPU use: 25% in headless software rendering, 3% with reduced motion | Headless Chromium |
| The page does not scroll while the drawer or menu is open, and the scrollbar space is always reserved | Focus returns to the button and the layout does not shift. With a classic scrollbar, side margins are a few pixels narrower than in Figma | Headless Chromium |
| The header does not fold while keyboard focus is inside it | Keyboard users would lose focus | Headless Chromium |
| Without JavaScript below the desktop layout, the footer lists the page links and the menu button is hidden | There was no navigation | Headless Chromium |

## Open items

- Firefox, Safari and a real phone were not tested. Recommendation: try the bar, drawer and menu on your phone and in Firefox.
- No favicon yet, so the browser logs a 404 for it. Recommendation: add it with the SEO task (M6) once you choose the artwork.
