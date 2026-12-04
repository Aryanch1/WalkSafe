# WalkSafe — Design

## Identity (written before coding)
- Subject fit: a safety companion used outdoors, often after dark, needs calm authority plus one urgent action colour.
- Layout structure: data hero first (concentric safety ring with ETA countdown number in the centre), then the start a walk form, then past walks. No photo hero.
- Navigation: dark navy dock bar (#101B33) with a raised coral centre Walk button. Tabs: Home / Contacts / Walk (centre) / Tips / Settings.
- Hero treatment: concentric SVG safety ring, coral progress arc, ETA number in Plus Jakarta Sans ExtraBold in the centre.
- Card shapes: radius 30, soft shadows, two layer glass where used (outer shadow view, inner overflow hidden clip for BlurView).
- Display font: Plus Jakarta Sans via @expo-google-fonts/plus-jakarta-sans (700/800). FoundIt used Outfit, so this is a different family.
- Palette: deep navy #101B33 (primary), coral #FF5A5F (action / ring / centre button), ground #F6F7FB, ink #101B33.
- Refresh motif: ring pulse / location pin ripple (RingPulse), scrubbed by state and replayed by a header Refresh button on web.
- Buttons: coral gradient primary with glow, spring press to 0.95 with haptics, chips pop on select, bouncing dots loading.

## Distinctness vs FoundIt
FoundIt: teal #0F766E, Outfit, flat underline tab bar, search board. WalkSafe shares none of: home structure (ring data hero vs search board), navigation chrome (navy dock with raised centre button vs flat underline bar), display font (Plus Jakarta Sans vs Outfit), palette (navy/coral vs teal/amber).

## Screen inventory (full flow)
Splash (Expo splash, navy) -> Welcome gate (Google / Create account with name, email, password, confirm match / Log in with forgot password / Continue without account, guest per visit) -> Home (ring hero, start walk form, past walks, disclaimer) -> Walk (active walk, countdown ring, check in, I am safe, overdue demo, contacts on walk, disclaimer) -> Contacts (demo trusted contacts, add contact form) -> Tips (destination, ETA, time chips, tips list DEMO/LIVE, disclaimer) -> Settings (profile editor with avatar resize, display name, email and method, password reset, sign out; guest card; demo data clear; history with clear; About reading version from config) -> Help (questions, disclaimer). Empty states: no active walk, no contacts picked, no history, no tips yet.

## Transition and animation plan
Stack slide from right between screens; dock taps use router.replace with haptic selection; primary buttons spring scale 0.95 with overshoot settle; chips pop to 1.12 on select; list cards stagger in on Home; ring arc animates with the live countdown each second; refresh plays the ring pulse loop for about 900ms then content settles; loading uses bouncing dots, never a frozen screen.

## Responsive plan
Checked widths: 360, 390, 430 (phones 5 to 7 inch, single column), 600 (foldable folded, capped content), 840 (tablet / unfolded, two pane Home), 1024 (two pane, capped 1024), 1440 (desktop shell, capped 1120). No horizontal scroll, tap targets at least 44px, instant reflow via useWindowDimensions breakpoints in lib/theme.ts.

## Per screen quality and distinctness
| Screen | Quality | Distinctness | Notes |
| Welcome | 8/10 | 9/10 | Navy ground, coral accents, ring mark; four option gate is a functional requirement, not a look. |
| Home | 9/10 | 10/10 | Ring data hero has no counterpart in FoundIt; strongest screen. |
| Walk | 9/10 | 10/10 | Live countdown ring plus check in / I am safe actions are unique to this concept. |
| Contacts | 8/10 | 9/10 | Simple contact cards in navy/coral; form density limits quality. |
| Tips | 8/10 | 9/10 | Time chips plus DEMO/LIVE labelling; content is WalkSafe specific. |
| Settings | 7/10 | 7/10 | Standard accounts card by spec; distinctness from palette and type only. |
| Help | 7/10 | 8/10 | Question cards in app palette, safety content specific. |
