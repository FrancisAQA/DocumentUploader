# Playwright TypeScript E2E Scaffold (Document Uploader)

This repository contains a minimal, reusable Playwright + TypeScript test scaffold tailored for the attached Document Uploader UI screenshots. It is intended as a starting point — replace placeholder selectors and assertions with real selectors once development provides them.

Getting started

1. Install dependencies
```powershell
npm install
npm run install-browsers
```

2. Copy `.env.example` to `.env` and update:
- `BASE_URL` — base URL of the application under test
- `TEAMS_WEBHOOK_URL` — optional Microsoft Teams incoming webhook to receive test run summaries
- `TEST_USERNAME` / `TEST_PASSWORD` — optional test credentials (do not store production secrets in repo)

3. Run tests
```powershell
npm test
# or with headed browser
npm run test:headed
# generate HTML report
npm run test:report
```

Files of interest
- `playwright.config.ts` — Playwright configuration, loads `BASE_URL` from environment
- `tests/login.spec.ts` — sample test referencing the first screenshot; uses the `LoginPage` POM
- `src/pages/LoginPage.ts` — Page Object Model for the login screen (placeholder selectors)
- `reporters/teams-reporter.js` — posts a minimal run summary to Microsoft Teams if `TEAMS_WEBHOOK_URL` is set
- `.env.example` — environment variables to configure

How to update selectors
- Replace the placeholder locators in `src/pages/LoginPage.ts` with the real `data-testid`, `id`, or other stable selectors when the application is ready. The project uses POM to make selector updates centralized.

Teams integration notes
- The Teams reporter sends a simple JSON payload to the Incoming Webhook. For richer cards or adaptive cards, update `reporters/teams-reporter.js` to post the desired JSON payload supported by Teams.
- If you prefer posting from CI (recommended), set `TEAMS_WEBHOOK_URL` in your CI secret store and keep it out of the repo.

Security & Performance tests
- This scaffold includes lightweight security checks in `tests/security.spec.ts`:
  - Verifies presence of common security headers (CSP, X-Content-Type-Options, X-Frame-Options, HSTS) on the base URL (best-effort).
  - Performs client-side input sanitization checks (injects a script-like payload and asserts the raw payload is not reflected unescaped in the page HTML).
  - A basic SQL-like payload test to check for obvious navigation/behavioural issues.
- Performance checks are in `tests/performance.spec.ts`:
  - Measures navigation timing (DOM/Load events) using the Navigation Timing API and a simple response-time check.
  - These are "soft" thresholds for early detection; tune thresholds based on your infra.

How to run security & performance tests
```powershell
# Run all tests (includes security & perf)
npm test

# Run only security tests
npx playwright test tests/security.spec.ts

# Run performance tests
npx playwright test tests/performance.spec.ts
```

Next steps I can help with
- Add more POMs and tests for subsequent screens as you provide screenshots or selectors.
- Add CI configuration (GitLab CI example exists in `instructions.txt` — I can generate `.gitlab-ci.yml` or GitHub Actions workflow as preferred).
- Harden the Teams reporter to include test details and links to HTML report artifacts.
