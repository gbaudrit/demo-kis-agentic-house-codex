# KIS Agentic Epic Delivery experiment

This repository hosts **01-house**, the first challenge in the KIS Agentic Epic Delivery demonstration. The challenge is to assemble a recognizable house from four independently delivered SVG pieces.

- [Challenge brief](challenge/BRIEF.md)
- [Shared challenge requirements](challenge/REQUIREMENTS.md)
- [Agent workflow entry point](AGENTS.md)
- [Experiment record](experiment.md)

## Run the application

Use Node.js 22.12+, 24 or 26 and npm.

```sh
npm ci
npm run dev
```

The canvas uses the SVG files available in the checkout. For build, unit and desktop/mobile browser checks:

```sh
npm run build
npm test
npx playwright install chromium
npm run smoke
```

The root `house-puzzle.json` is the composition contract. The build projects its viewBox, piece IDs, paths and layer order into the application inventory. The optional KIS Agentic Live Viewer can read the same root manifest and discover the four Git worktrees independently.
