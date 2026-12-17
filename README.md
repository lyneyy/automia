# Automia

**Live demo: https://lyneyy.github.io/automia/**

Automia is an Indonesian-language work assistant that turns a single sentence into an email draft, a calendar event, and a digital invitation. Its AI model was trained from scratch by our team (no external AI API), runs entirely in the browser, and never acts before the user reviews and approves the result. The local edition can also send directly through Gmail and Google Calendar.

Artificial Intelligence course project, Group 9, BINUS University @Bekasi. Aligned with SDG 8: Decent Work and Economic Growth.

> The app interface is in Indonesian, because it is built for Indonesian users. Try typing: `Tlg jdwlin rapat evaluasi bsk jm 9 pagi di Ruang B` ("please schedule an evaluation meeting tomorrow at 9 am in Room B").

## Features

- One sentence becomes an email, a calendar event, and an HTML invitation; follow-up sentences revise the result.
- Invitations can be sent through Gmail: as a styled HTML email from the connected local edition, or, in the web edition, copied as a styled card and pasted into a Gmail draft that opens with the recipient and subject filled in.
- Writes complete, context-aware emails: it detects the purpose (invitation, reminder, leave request, apology, thanks, follow-up, request, invoice, schedule change, cancellation, partnership offer, job application, report, confirmation, announcement) and the tone (formal, neutral, casual), then composes a greeting with the recipient's name, several paragraphs, event details with full dates, a call to action, and a sign-off. Ask for "lebih santai" or "lebih formal" to change the tone.
- Understands everyday Indonesian and chat abbreviations (bsk, lsa, jm, pkl, tgl, tlg, jdwlin, rpt, and more).
- A "What Automia caught" panel shows the task type predicted by the model, its confidence, and every extracted detail.
- Asks clarifying questions when details are missing or ambiguous instead of guessing.
- Preview and explicit approval before anything is sent or saved.
- Web edition: opens Gmail and Google Calendar with the fields pre-filled (no sign-in needed), exports `.eml`, `.ics`, and `.html`, installs on phones as a PWA, and works offline.
- Local edition: Google sign-in (OAuth 2.0 with PKCE), sending via the Gmail API, and saving to the Google Calendar API, with a confirmation step and duplicate-send protection.

## Quick start

| Edition | How to run | Open | Best for |
|---|---|---|---|
| Online | nothing to install | https://lyneyy.github.io/automia/ | Trying it out, installing on a phone |
| Web / PWA (local) | `MULAI-WEBSITE.cmd` or `npm start` | http://127.0.0.1:4174 | Demos, offline use |
| Local with backend | `MULAI-AUTOMIA.cmd` or `npm run start:local` | http://127.0.0.1:4173 | History in SQLite, sending through Gmail and Google Calendar |

Requires Node.js 22.13 or newer. The prebuilt bundles are committed, so the app runs without `npm install`. To connect Google, follow `docs/PANDUAN-GOOGLE.md` (in Indonesian).

## AI model (v2.0)

The model is trained with scikit-learn, exported to `lib/model.json`, and executed in the browser by `lib/nlp.ts`. Python and TypeScript predictions are tested to be identical within 1e-9.

| Component | Details |
|---|---|
| Algorithm | TF-IDF character n-grams (2 to 5, sublinear tf) + multinomial Logistic Regression, C = 3 |
| Task types | Email, Calendar, HTML Invitation, Edit Template, Multiple Actions |
| Model selection | 5 feature representations x 3 algorithms, 5-fold GroupKFold + challenge set (`ai/experiment_v2.json`) |
| Training data | 1,620 sentences from 270 templates, an 80-sentence challenge set, and 120 real sentences from our user survey (weight 3) |
| Confidence threshold | 0.75 (at least 90% of instructions answered directly) |
| Entity extraction | Rule-based: recipient, title, date, time (WIB), location, color, theme |

| Evaluation on data not used for training | Model v1 | Model v2 |
|---|---|---|
| Holdout v1.0 (40 sentences) | 95.0% | 100% |
| Holdout v1.1 (30 casual sentences) | 83.3% | 90.0% |
| Real survey sentences, without survey data in training | 79.2% | 82.5% |
| Real survey sentences, 5-fold cross-validation with survey data | | **94.2%** |
| Full system task-type accuracy, holdout v1.1 | 96.7% | 100% |

The v2 templates were written after studying the error types on the survey sentences, so the most honest figure for real users is the cross-validation result. Full details are in `ai/evaluation_v2.json` and `ai/figures/v2_perbandingan.png`. The v1.0 experiment (900 sentences, word TF-IDF) is kept in `ai/evaluation.json` and `ai/model_v1.json`.

## User survey (Data Gathering)

A 20-question survey (Google Forms, 22 to 25 November 2026) collected 50 responses: 90% handle digital administrative tasks every week, the main difficulty is composing message content, and all five Automia features were rated useful (mean 3.86 to 4.16 out of 5). Respondents also wrote 150 example instructions; 120 valid ones were labeled and used to evaluate and retrain the model. Aggregates are in `survey/ringkasan_survei.json`. Raw answers are not included in this repository.

## Project structure

| Path | Contents |
|---|---|
| `app/` | React user interface (`workspace.tsx`, `globals.css`) |
| `lib/` | Analysis engine (`nlp.ts`), trained model (`model.json`), validation, exporters, client API |
| `local/` | Local backend: SQLite server (`server.ts`), Google integration (`google.ts`), built bundles |
| `website/` | Static web edition and PWA (`dist/`), local server, GitHub Pages build script |
| `public/` | Icons, Montserrat font, manifest, service worker |
| `ai/` | Datasets, training and evaluation scripts, results, figures |
| `survey/` | Questionnaire and survey analysis scripts |
| `docs/` | Reports (Word, in Indonesian), guides, figures, report generators |
| `tests/` | Automated tests |

## Development

```sh
npm install                 # once, needs internet
npm run build               # rebuild website/dist and local/
npm test                    # core, client, PWA, and Google (mock server) tests
npm run check               # TypeScript check

pip install -r ai/requirements.txt
npm run train               # dataset v2, model comparison, training, export to lib/model.json, figures
node ai/eval_entities.mjs   # entity and full-system evaluation
```

Training is deterministic: running `npm run train` from a clean clone reproduces `lib/model.json` byte for byte.

More tests: `npm run test:api` (needs the local server running with a test `AUTOMIA_DATA_DIR` and `AUTOMIA_TEST_URL`) and `npm run test:browser` (needs the web edition running and Playwright).

To publish the online demo: `npm run build:website && npm run build:pages`, then push `website/pages-dist` to the `gh-pages` branch.

## Test status

45 core tests, 49 API tests, 11 client tests, 9 PWA tests, 18 Google integration tests (against a mock Google server), an HTTP smoke test, and a Chromium test covering desktop, a 390px phone, and offline reload all pass. Not yet tested: a real Google account, and installing the PWA on a physical phone.

## Privacy

- The web edition processes instructions in the browser and stores drafts in IndexedDB on the device.
- The local edition stores drafts in `local/data/`. When Google is connected, the refresh token is stored there encrypted (AES-256-GCM) and is never sent to the browser.
- Only the `gmail.send` and `calendar.events` scopes are requested, and emails or events are sent only for approved drafts after confirmation.
- Never share `local/data/` or `local/google-client.json`; both are excluded by `.gitignore`.

## License

The Montserrat font is licensed under the SIL Open Font License (`public/fonts/Montserrat-OFL.txt`).
