# MyRace Playwright coverage

## Page objects and specs

- `pages/login.page.ts` models the email/mobile sign-in and six-digit code screens. The sign-in specs check page content and client-side button state without requesting or hardcoding an OTP.
- `pages/dashboard.page.ts` and `tests/dashboard.spec.ts` cover the overview heading, metric labels, and chart panels.
- `pages/events.page.ts` and `tests/events.spec.ts` cover event list controls, status tabs, name search, and the Draft filter.

Dashboard and Events tests require a saved authenticated browser state. Run this setup script; it opens a browser and waits while you sign in with the registered QA account and enter the current code from your inbox. Once the dashboard appears, it saves cookies, local storage, and session storage locally:

```powershell
node scripts/save-auth-state.js
$env:STORAGE_STATE_PATH = "playwright\.auth\myrace-admin.json"
npx playwright test tests/dashboard.spec.ts tests/events.spec.ts --project=chromium
```

The setup creates `myrace-admin.json` and `myrace-admin.session.json` under the ignored `playwright\.auth` directory. They contain active session credentials; do not commit them. OTP entry remains manual and codes should not be stored in the repository or test data. Re-run the setup if the saved session expires.
