# Screenshot provenance

The six English screenshots use the built PiDone UI at `38bf46485ee9d371dce825e8bbaa3580ff0a2787`. The subsequent screenshot and version commits brought these images into [v0.14.0](https://github.com/pphboy/pidone/tree/v0.14.0/docs/assets/screenshots). Each website file is a byte-for-byte copy of the corresponding product PNG.

| Website | Product file in `docs/assets/screenshots/` | View |
| --- | --- | --- |
| `board.png` | `01-workbench.png` | Board and Main conversation |
| `planning.png` | `02-planning.png` | OpenSpec proposal |
| `team.png` | `03-execution.png` | Team and public execution log |
| `evolution.png` | `04-evolution.png` | Task evolution |
| `settings.png` | `05-settings.png` | Global model library and Worker assignment |
| `confirmation.png` | `06-confirmation.png` | Model deletion confirmation |

The capture used a temporary Notebook Git repository, a separate PiDone data directory and the project test server. The setup built on `tests/evolution-fixture.ts` and `tests/project-server.ts` to populate sample task, conversation and execution records with real local Git relationships. Playwright Chromium captured each view at 1600×1000. The settings example uses three sample model connections at `models.example.test`. The dialog was captured before confirming any deletion. No model was called.
