# Recurrent — Aviation Knowledge Refresher

## ✈️ [Open the app → pilotd98.github.io/Aviation-Review](https://pilotd98.github.io/Aviation-Review/)

On iPhone: open that link in Safari, tap Share → **Add to Home Screen**. After the first visit the whole app is saved on the device and **works offline** (airplane mode included).

A browser-based study app for a commercial multi-engine, instrument-rated pilot getting back into aviation. Flashcards, quizzes, scenario questions, and an oral-exam mode with spaced repetition. Runs entirely in the browser; no server, no accounts, no tracking, and no third-party requests.

## Run it

- **Local:** open `index.html` in a browser. That's it. (Offline caching needs `http(s)`, so to test it locally run `python3 -m http.server` in this folder and open `http://localhost:8000`.)
- **GitHub Pages:** push this folder to a repo, enable Pages (Settings → Pages → Deploy from branch → `main` / root). Open the URL on your iPhone in Safari, then Share → **Add to Home Screen** for a full-screen app with its own icon.

### Offline and updates

`sw.js` saves every file on the first visit. Each launch is served from that saved copy straight away and checks GitHub Pages in the background; when a newer version has been downloaded the app shows a **Reload** prompt. Nothing needs a version bump when questions change. **Stats → Settings → Offline use** shows whether the device is ready.

Progress is saved on each device in `localStorage` (key `recurrent.v1`). Use **Stats → Export** to move it between devices.

## What's in it

- **700 items** across 16 topics: Regulations (61/91), IFR Procedures, Charts & Plates, Navigation & GPS, Commercial Ops (135/121/117), Weather, Aerodynamics, Multi-Engine, Aircraft Systems, Airspace & Airport Ops, Aeromedical & ADM, Performance & W&B, Comms & ATC, Emergency Procedures, High-Altitude & Turbine, Instructing (FOI).
- 415 multiple-choice, 136 flashcards, 58 scenarios, 91 oral-exam questions.
- **Practice examiner**: a mock oral for the flight review, the IPC, the PA-44 or the C172S (or all of them as one checkride). 100 lines of questioning with 530 key points. Type or dictate an answer; the examiner asks a follow-up on what you missed, then shows the model answer and reference, and ends with a debrief of your weakest areas with a "Study this" button for each. History is saved and exported with your progress.
- **Learn tab**: 46 short review lessons (one topic each, with mnemonics, tables and a "Quiz this lesson" button), aligned to the Commercial and Instrument ACS and the FAA knowledge-test style.
- Every item carries an FAA source (CFR section, AIM paragraph, or handbook chapter) shown as a **Source** pill with the item id.
- Aircraft reference cards for the Cessna 172S and Piper PA-44-180 Seminole.
- "Back to current" checklist (flight review, IPC, medical, 90-day currency, documents).
- Tag filters: IPC, flight review, ATP, Part 135, CFI, C172, PA-44, Commercial ACS, Instrument ACS, Knowledge test.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (UI + logic) |
| `sw.js`, `manifest.webmanifest` | Offline cache and home-screen install details. Add any new file to the `FILES` list in `sw.js` |
| `assets/` | App icons and the two self-hosted fonts (Bricolage Grotesque, IBM Plex Sans; SIL OFL 1.1) |
| `scripts/validate.mjs` | Content check: ids, topics, tags, answer indexes, lesson quiz links, examiner patterns, offline file list |
| `data-*.js` | Question bank, one file per topic group (`data-more.js` holds the v2 topics) |
| `data-examiner.js` | Practice-examiner lines of questioning, key points and follow-ups |
| `audit/` | December 2026 accuracy audit: per-item change logs with sources |
| `data-lessons-*.js` | Learn-tab lessons |
| `SPEC.md`, `SPEC-v2.md` | Build specs, schemas, and the verified aircraft/regulatory facts the content was written against |

## Reporting a wrong question

Every card shows its id (e.g. `ifr-mcq-014`). Note the id and what's wrong, then [open an issue](https://github.com/PilotD98/Aviation-Review/issues/new); the item can be fixed in the matching `data-*.js` file.

## Checking a change

```
node scripts/validate.mjs
```

No dependencies. It loads the data files the way the browser does and fails on duplicate ids, unknown topics or tags, an answer index that is not one of the choices, a lesson quiz that points at a missing item, a broken examiner pattern, or a file the page needs that is missing from the offline list. GitHub Actions runs the same check on every push.

## Accuracy note

The bank was written against FAA sources and independently reviewed, then fully re-audited in December 2026 against the current AIM, 14 CFR, FAA handbooks and POH data; the changes and their sources are in `audit/`. Aircraft numbers are POH values for a typical airplane; always verify against the POH for the specific airframe you fly. The practice examiner scores by keyword matching and your own corrections; it is a study aid, not an evaluation. None of this is a substitute for the regulations, the AIM, or an instructor.

## License

Code and original content: [MIT](LICENSE). Fonts in `assets/fonts` are under the SIL Open Font License 1.1 (licence texts alongside them).
