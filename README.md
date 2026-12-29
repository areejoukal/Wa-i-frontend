# Waei (وعي) — Frontend PWA

Waei is a Progressive Web App that helps people build self-awareness and
reduce digital distraction: daily tasks, mood tracking, challenges,
achievements, a calendar with reminders, a mental brain-dump box, and an
AI assistant, in one Arabic right-to-left experience.

This repository is the **frontend**. The Laravel API it talks to lives in
[Wa-i-backend](https://github.com/areejoukal/Wa-i-backend).

> Waei was built by **Areej Oukal**, a Full Stack Developer, as her
> graduation project at the Islamic University of Gaza, where it received
> a grade of **99%**. It is not publicly deployed yet.
>
> Portfolio: https://areej.is-a.dev/ ·
> GitHub: https://github.com/areejoukal ·
> LinkedIn: https://www.linkedin.com/in/areejoukal/

## The problem

Attention is scattered across apps, so tasks, mood, and habits never
meet in one picture. Waei's frontend is designed as a calm daily home:
open it, see today, log your mood, finish a small task, and reflect —
with an AI assistant that knows your own data.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Entry point, redirects to the landing page |
| `LP.html` | Landing page |
| `Splash.html` | Splash / session check |
| `Login.html`, `Register.html` | Authentication, including social login |
| `forgot-password.html`, `reset-password.html` | Password recovery |
| `Dashboard.html` | Tasks, mood, calendar, achievements, AI chat, notifications |
| `Library.html` | Challenges library and progress |
| `offline.html` | Offline fallback page |

Plus `manifest.json`, `sw.js`, and app icons for installable PWA basics,
and `assets/js/config.js` as the single place for API configuration and
HTML escaping helpers.

## Tech

- Plain HTML, CSS, and JavaScript (no build step)
- Tailwind CSS via CDN, Cairo font, Arabic RTL layout
- REST calls to the Laravel API with a Sanctum Bearer token
- Service worker and web app manifest for PWA install basics

## How it connects to the backend

All API addresses come from `assets/js/config.js`:

- **Locally** (pages opened as files, or served from `localhost` /
  `127.0.0.1`): the frontend calls `http://localhost:8000/api`, so run
  the backend with `php artisan serve` first.
- **Deployed on the same domain as the API**: it uses the relative path
  `/api`, no change needed.
- **Deployed on a different domain**: edit the production branch of
  `apiBase`/`apiOrigin` in `assets/js/config.js` to the backend URL, and
  set `FRONTEND_URL` in the backend `.env` to this frontend's origin so
  social login can return its result safely.

User data and AI replies are escaped before being inserted into the
page, social-login messages are accepted only from the expected API
origin, and tokens are never read from the page URL.

## Run locally

1. Start the backend (see the backend README):
   `php artisan serve` in Wa-i-backend.
2. Serve this folder with any static server, for example:

   ```bash
   npx serve .
   ```

   Opening the HTML files directly also works for local development.
3. Open the landing page and register; verify your email, then log in.

## Honest limits

- Graduation project, not a launched product; no public users yet.
- The PWA basics (manifest, icons, service worker, offline page) exist,
  but offline data sync is not implemented: tasks need a connection.
- Dashboard and Library are large single files from the graduation
  build; splitting them into shared modules is planned polish, not done
  yet.
- Before production, the backend's Laravel version must be upgraded
  (see the backend README checklist).

## Author

**Areej Oukal** — Full Stack Developer building bilingual (Arabic/English)
web apps with Laravel, React, and MySQL.

- Website: https://areej.is-a.dev/
- GitHub: https://github.com/areejoukal
- LinkedIn: https://www.linkedin.com/in/areejoukal/
## Polish notes (December 2026 review)

Duplicate function definitions and debug console logs were removed, the PWA caches app pages for offline browsing only (no offline data sync), accessibility basics were improved (viewport, zoom, labels, autocomplete), and notification polling pauses while the tab is hidden. Tailwind still loads from CDN and some images are externally hosted; building Tailwind locally is a future step.
