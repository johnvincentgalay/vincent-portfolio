# Design system

Start in [base.css](../src/styles/base.css). Use the existing panel, strip, action and micro label styles before introducing new treatments.

| Token | Hex | Role |
| --- | --- | --- |
| `--bg` | #171B19 | Charcoal ground, faint contour lines |
| `--panel` | #1E2520 | Dossier and collection |
| `--surface` | #242B25 | Navigation and panel headers |
| `--inset` | #101813 | Recessed slots and viewer |
| `--edge` | #495346 | Decorative panel rules |
| `--control-edge` | #727F6E | Interactive outlines |
| `--accent` | #C9D39D | Primary action and current navigation |
| `--gold` | #E5CE90 | Selection and classification |
| `--text` | #E7E7DC | High-emphasis text |
| `--muted` | #B3BCB0 | Supporting text |

The 1224px maximum frame uses 33 and 67 fractional columns around a 16–24px gutter. At 1020px and below the viewer stacks above inspection text and the interest tree becomes a vertical list. At 760px and below the dossier condenses to a portrait and link above the main section. At 620px and below use three columns and remove the extra row of decorative slots.

Rajdhani’s compact uppercase fits the tabs and names more easily than Space Grotesk. Its straight edges also leave ornament to the drawings. IBM Plex Sans carries body copy and IBM Plex Mono marks technical details. Use the local Latin subsets. The 200ms item entrance has no effect on layout and can be disabled.

Keep a separate focus outline, visible check, text description and pressed state. Reserve bright fills for navigation and the inspection action. Never use stats as decoration. See [artwork](../design/character/README.md), [items](../design/icons/README.md) and [reference status](../design/references/README.md).
