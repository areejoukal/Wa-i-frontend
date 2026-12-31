<div align="center">

<img src="icons/icon-192x192.png" width="96" alt="Waei logo">

# Waei (وعي) — Frontend PWA

**A calm Arabic home for your day: tasks, mood, challenges, and reflection, with an AI assistant that knows your own data.**

![PWA](https://img.shields.io/badge/PWA-installable-2C4A4A)
![Arabic RTL](https://img.shields.io/badge/Arabic-RTL-92B775)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E)
![Graduation project](https://img.shields.io/badge/Graduation%20project-99%25-2C4A4A)

[Backend API](https://github.com/areejoukal/Wa-i-backend) ·
[Portfolio](https://areej.is-a.dev/) ·
[GitHub](https://github.com/areejoukal) ·
[LinkedIn](https://www.linkedin.com/in/areejoukal/)

</div>

> Waei was built by a team of four as their graduation project;
> the backend was built entirely by **Areej Oukal**, a Full Stack Developer at the Islamic University of Gaza, where it received
> a grade of **99%**. It is not publicly deployed yet; this repository is
> the reviewed and hardened version of the graduation code.

## The team

Waei was built by a **team of four** as their graduation project at the
Islamic University of Gaza, where it received a grade of **99%**. The
frontend in this repository is the team's shared work, while the
[backend API](https://github.com/areejoukal/Wa-i-backend) was designed
and developed entirely by **Areej Oukal** alone.

## The problem

Attention is scattered across apps, so tasks, mood, and habits never meet
in one picture. Waei's frontend is designed as a calm daily home: open it,
see today, log your mood, finish a small task, and reflect — with an AI
assistant that answers from your own data instead of generic advice.

## Features

- **Daily dashboard** — today's tasks, mood check-in, calendar, and
  achievements in one view
- **Challenges library** — multi-day challenges with per-day progress
- **AI assistant** — chat, reflections, and suggestions grounded in the
  user's own tasks and mood
- **Notifications and reminders** — unread counts and scheduled reminders
- **Installable PWA** — manifest, service worker, and offline page
  fallback for app pages (data actions still need a connection)
- **Arabic RTL first** — full right-to-left layout with the Cairo font

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Entry point: onboarding on first visit, then the landing page |
| `Splash.html` | Onboarding cards and session check |
| `LP.html` | Landing page: problem, features, team |
| `Login.html`, `Register.html` | Authentication, including social login |
| `forgot-password.html`, `reset-password.html` | Password recovery |
| `Dashboard.html` | Tasks, mood, calendar, achievements, AI chat, notifications |
| `Library.html` | Challenges library and progress |
| `offline.html` | Offline fallback page |

Shared pieces: `assets/js/config.js` is the single place for API
configuration and HTML escaping helpers, `manifest.json` and `sw.js`
provide the PWA layer, and `icons/` holds the app icons.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup and logic | HTML, vanilla JavaScript |
| Styling | Tailwind CSS (CDN) with custom CSS variables |
| Fonts and icons | Cairo, IBM Plex Sans Arabic, Material Symbols |
| PWA | Web App Manifest + Service Worker |
| API | Laravel REST API in [Wa-i-backend](https://github.com/areejoukal/Wa-i-backend) |

## How it connects

```mermaid
flowchart LR
    A[Waei PWA<br/>this repository] -->|REST + Bearer token| B[Laravel API<br/>Wa-i-backend]
    B --> C[(MySQL)]
    B --> D[AI provider<br/>optional, with local fallback]
```

The API base URL is resolved in one place, `assets/js/config.js`: locally
it points to `http://localhost:8000/api`, and when the frontend is deployed
on the same domain as the API it uses the relative `/api` path. No page
hardcodes a server address.

## Run locally

```bash
git clone https://github.com/areejoukal/Wa-i-frontend.git
cd Wa-i-frontend
python3 -m http.server 5500
# open http://localhost:5500
```

For real data, run the backend as well and keep it on port 8000, or edit
the API base in `assets/js/config.js`.

## Security notes

This codebase went through a full security review in December 2026.
User content is escaped before rendering, social-login messages are
accepted only from the expected origin, tokens are never accepted from the
URL, and default avatars are generated locally so user names are not sent
to third-party services.

## Known limits and roadmap

- Tailwind still loads from CDN; building it locally is the next step
- A few landing-page images (team photos) are externally hosted
- Offline mode covers app pages only, with no offline data sync
- Remember-me is implemented in the backend; wiring the frontend
  checkbox to it is pending

## Author

**Areej Oukal** — Full Stack Developer building bilingual websites and web
apps with Laravel, React, and MySQL.

[Portfolio](https://areej.is-a.dev/) ·
[GitHub](https://github.com/areejoukal) ·
[LinkedIn](https://www.linkedin.com/in/areejoukal/)
