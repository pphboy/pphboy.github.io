# Screenshot provenance

The four English screenshots use the built PiDone UI at `671f297d113076d5c8f363def75d77462e2ccd51`. The subsequent screenshot and version commits brought these images into [v0.13.0](https://github.com/pphboy/pidone/tree/v0.13.0/docs/assets/screenshots). Each website file is a byte-for-byte copy of the corresponding product PNG.

| Website | Product file in `docs/assets/screenshots/` | View |
| --- | --- | --- |
| `board.png` | `01-workbench.png` | Board and Main conversation |
| `planning.png` | `02-planning.png` | OpenSpec proposal |
| `team.png` | `03-execution.png` | Team and public execution log |
| `evolution.png` | `04-evolution.png` | Task evolution |

The capture used a temporary Notebook Git repository, a separate PiDone data directory and the project test server. The setup built on `tests/evolution-fixture.ts` and `tests/project-server.ts` to populate sample task, conversation and execution records with real local Git relationships. Playwright Chromium captured each view at 1600×1000. No model was called.
