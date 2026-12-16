# vincent-portfolio

**VINCENT — BUILD IN PROGRESS** is John Vincent Galay’s RPG-inspired portfolio. M0 and M1 cover the specification and a working visual prototype. The character is a temporary fictional illustration. Visual approval is pending.

[Desktop](design/prototypes/desktop.webp) · [Mobile](design/prototypes/mobile.webp) · [Tablet](design/prototypes/tablet.webp) · [Review notes](design/prototypes/README.md)

## Run locally

Use Node 24 LTS and npm. No credentials or runtime services are required.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Select a slot, filter the collection, then choose **Inspect project** or **Inspect item**. The project is this working prototype. Personal items tell stories. Empty slots have no action.

| Fragment | Destination |
| --- | --- |
| `#/inventory` | Dossier and collection |
| `#/projects/vincent` | Prototype overview |
| `#/items/block` | Childhood game mechanics story |
| `#/profile` | Background, education and values |
| `#/skills` | Interactive branches of interest |
| `#/quests` | Current goals |
| `#/hire` | Recruiter summary |

## Verify a change

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:browser
npm audit
```

With a compatible system Chromium, skip the browser download and set `CHROMIUM_PATH` to its executable for the test command. Browser tests serve the latest **dist** on loopback port 4173. Rebuild after edits. For a local look at the bundle, run `npm run preview`.

## Contribute

Read [AGENTS.md](AGENTS.md), the [vision](docs/PROJECT_VISION.md) and [requirements](docs/REQUIREMENTS.md). Start edits to confirmed facts in [profile.ts](src/content/profile.ts) and approved entries in [items.ts](src/content/items.ts). See the [content inventory](docs/CONTENT_INVENTORY.md) and [character profile](docs/CHARACTER_PROFILE.md).

Engineering notes cover the [architecture](docs/TECHNICAL_ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING_STRATEGY.md) and [release gates](docs/DEPLOYMENT.md). No website has been deployed by this milestone.
