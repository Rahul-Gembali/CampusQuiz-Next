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
