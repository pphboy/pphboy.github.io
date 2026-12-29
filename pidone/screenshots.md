# Screenshot provenance

The website uses seven PNGs from the [PiDone 0.16.0 release](https://github.com/pphboy/pidone/tree/v0.16.0/docs/assets/screenshots). They were captured in English with Playwright Chromium on product commit `3af5cc232fdc23b2e1890e57764a7b50d6ee51ae`. Each website image matches the corresponding product file byte for byte.

| Website | Product file in `docs/assets/screenshots/` | View |
| --- | --- | --- |
| `board.png` | `01-workbench.png` | Task board and Main conversation |
| `planning.png` | `02-planning.png` | OpenSpec proposal |
| `team.png` | `03-execution.png` | Team and public log |
| `settings.png` | `05-settings.png` | Model library and role assignments |
| `confirmation.png` | `06-confirmation.png` | Deletion blocked by an active assignment |
| `review.png` | `07-review.png` | Saved Searches review, candidate v1 |
| `preview.png` | `08-preview.png` | The same candidate in a separate tab |

The board and team use sample records in a temporary Git repository. The separate Saved Searches example used the controlled agent fixture and actual Git, browser and test checks. The reviewer opened the preview, saved a query with a tag, reloaded it and verified the two matching notes. Candidate v1 remained pending. The model endpoints are examples. No live model was called.
