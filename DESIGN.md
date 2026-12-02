# abc website: design notes

Source of truth: `abc-visual-system.pdf` (v3.1, 13 Oct 2026). This site follows it; where the guide and this site disagree, ask the owner.

## Tokens
| Role | Value |
|---|---|
| commune blue (fixed, from the logo) | `#233589` |
| paper | `#F3F0E8` |
| ink | `#121433` |
| shop colours | volt `#4844EA`, mint `#2FF0A0`, pink `#F43DAE`, violet `#9001E8`, orange `#FF6A1F`, yellow `#FFD21F` |

- Display: Bricolage Grotesque 800, opsz 48, tracking -2%, lowercase.
- Body: Bricolage 500, 1.5 leading.
- Labels: Space Mono 700, uppercase, tracking +12%.
- Light shop colours (mint, yellow, orange, pink) take ink text. Dark ones (blue, volt, violet) take paper.
- Logo: the supplied artwork only (`src/img/logo.png`), never redrawn. On blue it is recoloured to paper, not redrawn.

## Components
- Keys: 2.5px ink edge, 5px hard ink shadow, no glow, hover lifts 2px, press sinks 4px. One primary key per screen.
- Tickets: ink tab, yellow date plate, status chip (dashed, solid, filled).
- Tape: tilted yellow strip under the hero.
- Crew: grainy shop-colour spheres with 2-4 ink marks for a face. Click one.
- Pillar machines: one 3-second loop per pillar, built from sparks, parts and crew.

## Voice
Lowercase, short, no exclamation marks, one CTA per section. Missing facts are written as `[ADD ...]` and never guessed. No invented stats, sponsors or testimonials.

## Structure
Three hash-routed tabs: `#home`, `#events`, `#abg`. `#join` scrolls to the join section on home.
