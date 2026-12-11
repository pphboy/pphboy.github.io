# Screenshot provenance

`board.png`, `evolution.png`, and `team.png` are the actual PiDone UI at source commit `13ef25cbb40760a89e583f1d3c08541de1aee212`, populated using the synthetic `/__test/evolution/setup` and `/__test/live/setup` fixtures in `tests/e2e-server.ts`. The displayed project name, task titles and IDs are generated fixtures, not personal project data. No model was invoked.

Capture: with installed upstream dependencies and built `dist/web`, run `tests/e2e-server.ts` using `tsx` with a fresh temporary `HOME` and `TMPDIR`, `HOST=127.0.0.1`, and an unused `PIDONE_E2E_PORT`. POST to both fixture setup endpoints, open `/projects/P-000000000001` in Playwright Chromium at 1440×900, wait for `.task-card`, and screenshot. Stop the fixture server and delete the temporary directories afterwards. The test server creates its own temporary Git repository, SDK and data directories via `tests/helpers.ts`.

The evolution and team views were captured in English UI using the same isolated fixture setup. The Team view shows the synthetic evolution task and its generated execution log. Temporary project names and IDs are fixture-generated; no private project data or model calls were used.
