# JEE mock room

Timed JEE Main practice in the browser: past-year questions with worked solutions, a mistakes notebook, time analysis, and your own uploaded papers.

## Files

- `index.html`: page structure and styles
- `bank.js`: the question bank, in a plain-text format described at the top of the file
- `app.js`: test engine, results, mistakes and progress
- `import.js`: uploads (PDF, .docx, images, text, HTML, CSV, JSON), page viewer and paper editor

There is no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

## Where data lives

Results and uploaded papers stay in the visitor's own browser. Nothing is sent to a server.

## Questions

The questions come from memory-based papers released by coaching institutes (27 Jan 2024 Shift 1, 22 Jan 2025 Shift 1, 22 Jan 2026 Shift 1). They are reworded, and a few missing options were filled in. Not affiliated with NTA.
