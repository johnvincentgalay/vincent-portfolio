# Technical architecture

The M1 client is a static Vite build targeting current browsers. Node 24 is used for tooling. No database, authentication, analytics, environment variables, third-party font requests or runtime API are required.

| Boundary | Responsibility |
| --- | --- |
| `src/content/` | Public profile, branches, goals and discriminated item types. A project needs status and evidence. |
| `src/inventory.ts` | Pure filtering, selection fallback, wraparound and link generation |
| `src/routes.ts` | Match known fragments and item IDs, recover unknown links |
| `src/main.tsx` | Header, landmark focus, hash changes, local state and mode switching |
| `src/components/` | Dossier, portrait, inspection, dialogs, secondary sections and recruiter view |
| `src/styles/` | Tokens, inventory, secondary layouts and responsive overrides |
| `public/` | Deliberately public illustrations, SVG identity, contour texture and robots restriction |
| `scripts/notices.mjs` | Include runtime dependency and font licenses in the static output |

Filter changes preserve an in-scope selection. On direct entry, an item resolves from its exact category and ID. An unknown fragment displays a recovery link. The browser owns history. Motion settings are session-only and disappear on reload. JavaScript is required for this prototype.

## M2 design notes

Move from fragment links to canonical paths such as `/hire` and `/projects/vincent`. Retain fragment redirects and test deep links on the actual static host. Evaluate prerendering important text and metadata.

Define a public export step with approved or published states only. Reject duplicate or missing IDs and dangling links. A project points to evidence and demonstrated skills. A pathway orders verified project and skill IDs against a career objective. Derive reverse relationships. Keep job-specific pages inactive until the evidence supports them. Experiences should identify organization, role, work, collaborators and verified outcome. Achievements need a confirmed event and approval for any date. These are future models.
