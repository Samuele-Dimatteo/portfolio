# Night work log

All choices below await approval, except: motto wording, server-rendered 404, darker form borders and the
placeholder favicon, approved on 2026-12-30.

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

## 2026-12-30: M3 to M6

Built on the same branch while M2 is still awaiting approval, as requested. M5 is not complete: no real
message has been delivered.

| Choice | Why | Verified |
|---|---|---|
| Motto "Costruisco web." / "I build for the web." and workflow in first person singular | Copy rule in the brief | Screenshots |
| The motto types itself with CSS; keys typed by the visitor appear at the bottom of the terminal | Works without JavaScript and keeps normal keyboard behaviour | Headless Chromium |
| Timeline is stacked when the sticky panel does not fit the screen, without JavaScript and with reduced motion | Never traps scrolling. Phones with browser toolbars may get the stacked version | Headless Chromium |
| 404 page rendered by the server, not prerendered (changes the architecture decision) | English copy under `/en/` and the requested path in the terminal | Status 404 and escaping checked |
| "privacy policy" in the form is an underlined link opening a new tab | Typed text is not lost; Figma shows plain text | Headless Chromium |
| Contact API also rejects non-JSON requests and bodies over 40 KB; only valid attempts count for the rate limit | Abuse protection | 17 tests, fake SMTP server |
| Cookie paragraph says only the theme choice is stored | The language is in the URL, nothing is stored for it | Read |
| Sample projects link to `https://example.com` | Keeps the buttons of the design visible | Build |
| Favicon: blue square with an accent dot | Placeholder to avoid the missing file error | Build |
| Page titles are "Page \| Samuele Dimatteo"; new descriptions per page | SEO | Built HTML |
| Sample texts in American English, as in Figma | One spelling | Search |

## Sample content to replace

- Second paragraph of the About page, including hobbies.
- Timeline steps 2023 and Today, and the short versions on the landing page.
- Tool names under Skills, the three projects, photo and images.
- Bracketed data in the privacy policy (date, address, email, retention, providers).

## Needs you

- SMTP app password: put `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO` in `.env`, restart and
  send one message from `/contatti`. Recommendation: do it before approving M5.
- Behind a proxy all visitors share one rate limit until the proxy settings are done (R1).
- The floating button covers the right end of the timeline progress bar on desktop. Recommendation: leave it
  unless it bothers you.
- The privacy text says there are no analytics tools; update it if Umami is added.

## 2026-12-30: review of M3 to M6

| Choice | Why | Verified |
|---|---|---|
| Form field and checkbox borders at 55% text colour, stronger than Figma | 3:1 contrast for control edges | Not measured |
| The terminal ignores `/` and `'`, and Space scrolls after 5 seconds without typing | Browser shortcuts and scrolling keep working | Not re-tested after the change |
| Visible focus ring on accent buttons, smaller headings and thumbnails with large browser text | Review findings | Overflow measured with a 32px default font |

## Accepted limits

- Theme colours use `light-dark()`: Safari before 17.5 and Firefox before 120 show broken colours.
  Recommendation: accept and state it as the minimum supported version.
- With a 32px default font at 320px width, some pages still overflow by up to 5px.
- With a 32px default font, the dotted wordmark in the mobile bar is small and hard to read.
- The rate limit counts each IPv6 address separately. Recommendation: group by /64 with the proxy setup (R1).
