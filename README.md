# CampusQuiz Next

A redesigned, browser-first quiz and assessment portal, derived from CampusQuiz. 

**[Open the public preview](https://rahul-gembali.github.io/CampusQuiz-Next/)**

## Explore

- Select **Try demo** for a fictional student account. Take a practice assessment, then visit the student profile to review results, scores, and history.
- Select **Faculty** and **Open demo** to explore the examination builder, question bank, dashboard and settings.
- Faculty AI settings support your own Gemini or OpenRouter key and model selection. AI is optional; use free models and stay within your provider's free quota. No paid API keys are included.
- Responsive layouts, a compact faculty sidebar, simplified API setup (provider → API key → exact model ID), dark mode, transitions, and reduced-motion support.
- Campus photo supplied by the project owner. College emblem from the institution’s [official website](https://avanthienggcollege.ac.in/), used for identification; this is a student project preview, not an official examination portal.

## Hosting and privacy

The public preview runs entirely on GitHub Pages and needs no dedicated server. Student records, exam results and settings are stored in this browser under a separate CampusQuiz Next namespace. They do not sync between devices. Use fictional information, not real student records, passwords, examination data, or confidential documents. The demo faculty workspace is intentionally accessible without institution authentication.

The existing Supabase adapter is retained **without any project URL or key**. Before activating cloud sync in a real deployment, implement Supabase Auth, student/faculty role checks and restrictive row-level security on every table; replace local demo sessions and password hashing with managed authentication. Never include service-role keys or shared credentials in frontend code. Simply adding the project URL and public key does not make the demo secure.

## Run locally

Serve this folder using any static HTTP server, for example:

```bash
python -m http.server 8000
```

Open http://localhost:8000. No build step required.

## License

MIT. See LICENSE. This repository is a separate preview; the original CampusQuiz repository is unchanged.

## Offline classroom trial

1. Open CampusQuiz online on each device first so the service worker can cache the exam UI. AI calls and PDF ingestion require connectivity.
2. Schedule on the faculty device. Each schedule receives a fresh ID. Export the student .exam.json and matching private .key.json before changing questions. Only share the student file. Scheduling alone affects this browser only.
3. On student devices import the exam. The app keeps an exam snapshot and saves answers locally. Reopen in the same browser and profile after an interruption. The earlier of the scheduled close and the attempt time limit applies.
4. Download each result JSON and return it to faculty for import and key grading. Back up records before clearing site data. Only use fictional data for this preview. Local checksums cannot establish student identity or prevent deliberate changes.

Completed attempts use IndexedDB with limited localStorage fallback. Optional HTTPS webhook delivery must be enabled and saved on the submitting device. Previously saved webhook settings require saving again. Requests start after a random delay of up to 8 seconds. Temporary failures retry with backoff while the app is open, including after reopening or reconnecting. Receivers must deduplicate by attemptId and only return HTTP success after saving. Older pending exports are not automatically forwarded. Never distribute tokens in student files.

The compiled utilities and Lucide icons are bundled for offline use. The CSS uses Tailwind 3.4.17 and the icon subset uses Lucide 0.468.0. See assets/NOTICE.txt.
