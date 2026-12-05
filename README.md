# SMMARIA WEB2APK — Frontend

A lightweight, responsive Vanilla JavaScript frontend using five HTML entry pages. Every HTML page imports **only** `assets/js/app.js`; the application entry point loads the stylesheets, router and feature modules.

## Pages

- `index.html` — public landing page, feature overview and plan presentation.
- `login.html` — customer sign-in.
- `register.html` — customer registration.
- `dashboard.html` — complete customer workspace with app creation, configuration, native feature selections, integrations, builds, publishing, teams, billing and account settings.
- `admin.html` — platform administration workspace.

## Run locally

Because the project uses native JavaScript ES modules, serve the `frontend` directory through a local web server. Do not open the HTML files with `file://`.

For example, from the `frontend` directory:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Demo mode and backend connection

Without an API URL the frontend runs in local demo mode. Registration/login create a local demo session, project metadata and settings are stored in the browser, and the UI can be explored. Demo mode does **not** compile APK/AAB files, send push notifications, charge payments, or connect to device APIs.

To connect an API, open Dashboard → Account settings and enter the API base URL, or set `window.SMMARIA_API_BASE_URL` before `assets/js/app.js` loads. The frontend stores a URL entered in settings in `localStorage` under `sw2a_api_base`.

## Expected backend API contract

The current frontend expects JSON APIs and bearer-token authentication:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/login` | Sign in; return `{ token, user }` |
| POST | `/api/v1/auth/register` | Register; return `{ token, user }` |
| GET | `/api/v1/auth/me` | Current user (future profile refresh) |
| GET/POST | `/api/v1/projects` | List/create projects |
| POST | `/api/v1/builds` | Submit a build request |
| GET | `/api/v1/billing/plans` | List plans |
| GET | `/api/v1/admin/overview` | Admin metrics |
| GET | `/api/v1/admin/users` | Customer records |
| GET | `/api/v1/admin/builds` | Platform build jobs |
| GET | `/api/v1/admin/settings` | Platform settings |

The API should return consistent JSON and meaningful HTTP errors. For ZIP project creation, the frontend sends multipart form data with the uploaded file under `file`. The backend must enforce file size/type limits, safely inspect ZIP contents and reject path traversal.

## Important integration notes

1. Implement server-side authorization for every customer and admin endpoint. Hiding an admin link is not security.
2. Configure CORS for the exact frontend origin.
3. Implement real build workers using isolated disposable workspaces and a queue. A frontend build request alone does not produce an APK.
4. Store APK/AAB artifacts in private object storage and issue authorized download URLs.
5. Keep Android signing keys, provider secrets and payment credentials on the backend. Never place secrets in frontend files or local storage.
6. Validate website URLs server-side and block private, loopback, link-local and metadata IP ranges to prevent SSRF.
7. Native feature selections are configuration intent. Each requires actual Android implementation, permissions, plugin setup and a tested JavaScript bridge before it works in the generated app.
8. Integrations and publishing require provider-specific credentials and review. This frontend does not claim to submit apps to stores automatically.

## Browser storage

Demo projects and configuration use localStorage. This is for prototyping only; production projects, uploaded ZIPs, settings, builds, billing and team membership must be persisted and authorized by the backend.

## Project structure

The `assets/js/modules` folder contains customer workspace views. `assets/js/admin` contains administrator views. `assets/js/utils` contains reusable helpers, validation, notifications and browser storage. All HTML entry pages load only `assets/js/app.js`.
