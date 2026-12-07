# Session Management for Playwright Tests

## Purpose

This document explains how authenticated Playwright sessions are saved, reused, and maintained in `D:\Automation\Playwright\MYRACE`.

It covers:

- the authentication model used by the MyRace portal
- why the original session setup failed
- the exact changes made to make authenticated tests stable
- step-by-step instructions to save, reuse, refresh, and troubleshoot sessions

## Problem Observed

Running the Chromium suite initially produced:

- 2 passed: `tests/auth/login.spec.ts`
- 4 failed: `tests/dashboard.spec.ts`, `tests/events.spec.ts`

All 4 failures showed the sign-in page instead of the authenticated app. The error contexts contained the sign-in heading and "Continue with Google" / "Send sign-in code" content, even though the tests navigated to `/overview` or `/events`.

### Evidence

From the failed dashboard error context:

```text
Locator: getByText('Good afternoon', { exact: true })
Expected: visible
Error: element(s) not found
...
Page snapshot showed: "Sign in to MyRace"
```

A direct probe using the saved Playwright storage state showed:

```text
AUTH 401 https://.../api/auth/refresh
URL https://.../sign-in?returnUrl=%2Foverview
```

The saved session was no longer valid. In addition, the app uses rotating refresh tokens, which makes parallel reuse of one saved cookie unsafe.

## How MyRace Authentication Works

The app is an Angular SPA. By inspecting the built bundle (`/main-NZCHRWYJ.js`) and observing network behavior, the relevant auth behavior is:

- **Access token** is kept in memory (`accessToken` signal). It is not persisted to `localStorage` or `sessionStorage`.
- **Refresh token** is an HTTP-only cookie named `mri_rt`, scoped to `/api/auth`, `Secure`, `SameSite=Strict`.
- On app load, `restoreSession()` calls `refreshAccessToken()` / `callRefresh()`, which POSTs to `/api/auth/refresh`.
- On successful refresh, the app:
  - stores the new access token in memory
  - schedules the next refresh before token expiry
  - receives/rotates the refresh cookie (`mri_rt`) from the server
- If refresh fails with a normal auth error, session restore fails and the app redirects to sign-in.
- Cross-tab sync uses `BroadcastChannel` (`mri-auth`) for `signed-in` / `signed-out` messages, not persisted session storage for tokens.

### Implication for Playwright

Playwright `storageState` captures cookies and localStorage/origin storage. That is enough to capture `mri_rt`, but:

1. The saved `mri_rt` can expire or be invalidated.
2. Because the refresh token is **rotated** on refresh, two browser contexts refreshing with the same old token will race. One may succeed and rotate the token; the other may fail and be redirected to sign-in.
3. Tests must not run authenticated flows in parallel against the same persisted refresh-token snapshot unless the snapshot is updated after rotation.

## How the Session Is Saved

There are two saved artifacts. They serve different purposes.

### 1. Playwright storage state (`myrace-admin.json`)

This is the primary authenticated session file:

```text
playwright/.auth/myrace-admin.json
```

It is written by:

```js
await context.storageState({ path: statePath });
```

It contains:

- **cookies** for the configured domain, especially `mri_rt` for `/api/auth`
- **origins** / `localStorage` data for the configured origin

For this app, the important part is the `mri_rt` refresh-token cookie. A simplified example:

```json
{
  "cookies": [
    {
      "name": "mri_rt",
      "value": "<refresh-token>",
      "domain": "myraceindia-portal-qa.excelenciaconsulting.com",
      "path": "/api/auth",
      "expires": 1803964224,
      "httpOnly": true,
      "secure": true,
      "sameSite": "Strict"
    }
  ],
  "origins": []
}
```

When a new Playwright context is created with this state, the browser receives the saved cookie. The app then calls `/api/auth/refresh`, obtains a fresh in-memory access token, and restores the authenticated session.

The access token itself is **not** saved in this file because the app keeps it only in memory.

### 2. sessionStorage snapshot (`myrace-admin.session.json`)

This is an optional supporting file:

```text
playwright/.auth/myrace-admin.session.json
```

It is written by `scripts/save-auth-state.js` using `page.evaluate()` to read all `window.sessionStorage` entries from the logged-in page:

```js
const sessionStorage = await page.evaluate(() => ({
  origin: window.location.origin,
  entries: Object.fromEntries(
    Array.from({ length: window.sessionStorage.length }, (_, index) => {
      const key = window.sessionStorage.key(index);
      return [key, key === null ? "" : window.sessionStorage.getItem(key) ?? ""];
    }),
  ),
}));

fs.writeFileSync(
  sessionStoragePath,
  JSON.stringify(sessionStorage, null, 2),
  { mode: 0o600 },
);
```

It has this shape:

```json
{
  "origin": "https://myraceindia-portal-qa.excelenciaconsulting.com:446",
  "entries": {}
}
```

The entries are currently empty because the app does not keep its auth token in sessionStorage. The file is still saved because the custom fixture can restore any sessionStorage-based state if the app starts using it.

During tests, the fixture restores it with `page.addInitScript()` before the app loads:

```ts
await page.addInitScript((snapshot) => {
  if (window.location.origin === snapshot.origin) {
    for (const [key, value] of Object.entries(snapshot.entries)) {
      window.sessionStorage.setItem(key, value);
    }
  }
}, snapshot);
```

The origin check prevents injecting values into an unrelated site.

### 3. Why saving happens again after tests

The app rotates the refresh cookie when `/api/auth/refresh` is called. Therefore the saved cookies must be updated after a test. The custom fixture does this after each test:

```ts
await page.context().storageState({ path: statePath });
```

This writes the current browser context cookies and origin storage back to `STORAGE_STATE_PATH`. It also rewrites the sessionStorage snapshot from the current page.

So the full save lifecycle is:

```text
Manual login
   -> save auth files
      -> tests load auth files
         -> app refreshes token and rotates mri_rt
            -> fixture saves updated auth files
               -> next test loads updated auth files
```

### 4. Save paths and environment variables

| Variable | Purpose | Default |
|---|---|---|
| `BASE_URL` | Environment to authenticate against | required |
| `STORAGE_STATE_PATH` | Playwright storage-state file | `playwright/.auth/myrace-admin.json` in save script; required in tests to avoid skip |
| `SESSION_STORAGE_PATH` | sessionStorage snapshot file | `STORAGE_STATE_PATH` with `.json` replaced by `.session.json` |

If `SESSION_STORAGE_PATH` is not set, `fixtures/authenticated-test.ts` derives it automatically:

```ts
function sessionStoragePathFor(statePath: string): string {
  return (
    process.env.SESSION_STORAGE_PATH ||
    statePath.replace(/\.json$/i, ".session.json")
  );
}
```

### 5. What is actually secret

Treat both saved files as secrets:

- `myrace-admin.json` contains the refresh cookie.
- `myrace-admin.session.json` may contain any sessionStorage values.

They are intentionally gitignored:

```gitignore
.env
/playwright/.auth/
```

Never commit them or paste their contents into tickets/chat.

## Files Involved

| File | Role |
|---|---|
| `.env` | Local env vars: `BASE_URL`, `STORAGE_STATE_PATH` |
| `.env.example` | Example env vars for local setup |
| `scripts/save-auth-state.js` | Manual script to sign in once and save auth state |
| `playwright/.auth/myrace-admin.json` | Playwright storage state (cookies + origins) |
| `playwright/.auth/myrace-admin.session.json` | Optional sessionStorage snapshot captured by save script |
| `fixtures/authenticated-test.ts` | Custom Playwright fixture that injects sessionStorage and persists rotated auth state |
| `playwright.config.ts` | Test config; forces single worker when saved auth is used |
| `tests/dashboard.spec.ts` | Authenticated dashboard smoke test |
| `tests/events.spec.ts` | Authenticated events smoke tests |
| `pages/dashboard.page.ts` | Dashboard page object |
| `pages/events.page.ts` | Events page object |

`playwright/.auth/` and `.env` are gitignored.

## Changes Made

### 1. Added storage state configuration

`.env` now includes:

```env
BASE_URL=https://myraceindia-portal-qa.excelenciaconsulting.com:446
STORAGE_STATE_PATH=playwright/.auth/myrace-admin.json
```

`STORAGE_STATE_PATH` points Playwright tests and fixtures to the saved auth snapshot.

### 2. Made authenticated test execution single-worker

In `playwright.config.ts`:

```ts
dotenv.config();

const hasSavedAuth = Boolean(process.env.STORAGE_STATE_PATH);

export default defineConfig({
  // ...
  workers: hasSavedAuth ? 1 : process.env.CI ? 2 : undefined,
  // ...
});
```

**Why:** the app rotates `mri_rt` on refresh. Parallel workers sharing the same saved refresh token can invalidate each other. Serial execution prevents the token-rotation race.

### 3. Persisted rotated auth state after each test

`fixtures/authenticated-test.ts` was updated to save the browser context storage state after a test finishes. It also restores an optional sessionStorage snapshot before navigation.

Key behavior:

```ts
export const test = base.extend({
  page: async ({ page }, use) => {
    const statePath = process.env.STORAGE_STATE_PATH;
    const sessionStoragePath = statePath
      ? sessionStoragePathFor(statePath)
      : undefined;

    if (sessionStoragePath && fs.existsSync(sessionStoragePath)) {
      // Validate and inject sessionStorage before app scripts run.
      await page.addInitScript((snapshot) => {
        if (window.location.origin === snapshot.origin) {
          for (const [key, value] of Object.entries(snapshot.entries)) {
            window.sessionStorage.setItem(key, value);
          }
        }
      }, rawSnapshot);
    }

    await use(page);

    // After test: persist rotated cookies/storage for next test.
    if (!statePath || page.isClosed()) return;
    try {
      await page.context().storageState({ path: statePath });
      if (sessionStoragePath) {
        const snapshot = await page.evaluate(() => ({
          origin: window.location.origin,
          entries: Object.fromEntries(
            Array.from({ length: window.sessionStorage.length }, (_, index) => {
              const key = window.sessionStorage.key(index);
              return [key, key === null ? "" : window.sessionStorage.getItem(key) ?? ""];
            }),
          ),
        }));
        fs.writeFileSync(sessionStoragePath, JSON.stringify(snapshot, null, 2));
      }
    } catch {
      return;
    }
  },
});
```

**Why:** after a successful `/api/auth/refresh`, the server rotates `mri_rt`. Saving the latest storage state ensures the next test uses the newest valid refresh cookie.

### 4. Fixed brittle page-object locators

These were test robustness issues exposed after auth was fixed.

#### Dashboard

`pages/dashboard.page.ts`:

- Greeting changed from exact `Good afternoon` to `/^Good (morning|afternoon|evening)\b/`.
- Events nav changed to role-based link: `getByRole("link", { name: /^Events\b/ })`.
- Metric/chart text checks use tolerant regexes and `.first()` where needed.

#### Events

`pages/events.page.ts`:

- Status tabs are located by role/name pattern: `getByRole("tab", { name: /^Draft(?:\s|$)/ })`.
- Search input uses `getByRole("searchbox", { name: "Search events" })`.
- State/race-day filters use `getByRole("combobox", { name: "State" | "Race day" })`.

**Why:** the UI renders tab labels with counts (`All 48`, `Draft 36`) and specific accessible roles. Exact text locators were too strict or matched the wrong thing.

### 5. Made the Draft filter assertion meaningful

`tests/events.spec.ts` now asserts:

```ts
await events.selectStatus("Draft");
await expect(page.getByRole("tab", { name: /^Draft\b/ })).toHaveAttribute(
  "aria-selected",
  "true",
);
await expect(
  page.getByRole("cell", { name: "Draft", exact: true }).first(),
).toBeVisible();
```

**Why:** the previous assertion looked for `No code yet`, which is data-dependent and not a reliable indicator that the Draft filter is active.

## Session Save Flow (`scripts/save-auth-state.js`)

Use this script when there is no valid saved session, or when tests redirect to sign-in.

### What the script does

1. Loads `.env`.
2. Reads:
   - `BASE_URL` (required)
   - `STORAGE_STATE_PATH` (default: `playwright/.auth/myrace-admin.json`)
   - `SESSION_STORAGE_PATH` (default: storage state path with `.session.json`)
3. Launches a **headed** Chromium browser with `ignoreHTTPSErrors: true`.
4. Opens:

   ```text
   ${BASE_URL}/sign-in?returnUrl=%2Foverview
   ```

5. Waits for you to complete sign-in manually (including OTP/Google flow as needed).
6. Waits until URL pathname becomes `/overview` and the Dashboard text is visible.
7. Captures `window.sessionStorage` from the browser page.
8. Creates auth directories if needed.
9. Saves Playwright storage state:

   ```js
   await context.storageState({ path: statePath });
   ```

10. Saves sessionStorage snapshot as JSON with mode `0600`.
11. Prints how many sessionStorage entries were saved.

### Command

```powershell
node scripts/save-auth-state.js
```

### Expected output

```text
◇ injected env (2) from .env
Sign in in the opened browser, then wait for the dashboard.
Saved local browser state and N session-storage entries.
```

`N` can be `0`; this is acceptable if the app does not rely on sessionStorage for auth. The critical artifact for this app is the rotated refresh cookie in `myrace-admin.json`.

## Session Reuse Flow During Tests

### 1. Test loads env/config

`playwright.config.ts` loads `.env` and sets:

- `baseURL` from `BASE_URL`
- `workers: 1` when `STORAGE_STATE_PATH` is present

### 2. Authenticated tests opt into saved state

Example from `tests/dashboard.spec.ts`:

```ts
const storageState = process.env.STORAGE_STATE_PATH;

test.describe("Dashboard", () => {
  test.skip(
    !storageState,
    "Set STORAGE_STATE_PATH to a locally saved, authenticated Playwright state.",
  );

  if (storageState) {
    test.use({ storageState });
  }
  // ...
});
```

If `STORAGE_STATE_PATH` is not set, authenticated tests are skipped with a clear message.

### 3. Fixture injects sessionStorage

Before the page is used, `fixtures/authenticated-test.ts` adds an init script that restores sessionStorage entries only when `window.location.origin` matches the snapshot origin.

### 4. App restores session

When the page navigates to `/overview` or `/events`, the SPA startup code attempts restore:

- calls `/api/auth/refresh` with cookies from storage state
- on success, receives access token + rotated `mri_rt`
- renders authenticated UI

### 5. Fixture persists rotated state

After each test, the fixture writes the latest context `storageState` back to `STORAGE_STATE_PATH`. This keeps the refresh cookie current for the next test.

## Step-by-Step: Fresh Setup

1. **Install dependencies**

   ```powershell
   npm install
   npx playwright install
   ```

2. **Create `.env`**

   ```env
   BASE_URL=https://myraceindia-portal-qa.excelenciaconsulting.com:446
   STORAGE_STATE_PATH=playwright/.auth/myrace-admin.json
   ```

3. **Save authenticated state**

   ```powershell
   node scripts/save-auth-state.js
   ```

   Complete sign-in in the opened browser.

4. **Confirm auth files exist**

   ```powershell
   Get-ChildItem playwright\.auth
   ```

   Expected files:

   - `myrace-admin.json`
   - `myrace-admin.session.json`

5. **Run tests**

   ```powershell
   npx playwright test --project=chromium
   ```

## Step-by-Step: Refreshing an Expired Session

Symptoms:

- tests redirect to `/sign-in?returnUrl=%2F...`
- page snapshot shows "Sign in to MyRace"
- probing `/api/auth/refresh` returns 401 `sign_in_required`

Fix:

1. Re-run the save script:

   ```powershell
   node scripts/save-auth-state.js
   ```

2. Complete login manually in the opened browser.
3. Re-run tests:

   ```powershell
   npx playwright test --project=chromium
   ```

## Verification Performed

After applying the fixes and refreshing auth:

```powershell
npx tsc --noEmit
npx playwright test tests/auth/login.spec.ts --project=chromium
npx playwright test --project=chromium
npx playwright test --project=chromium
```

Observed results:

- `tsc --noEmit`: pass
- login spec: `2 passed`
- full Chromium suite: `6 passed (43.3s)`
- full Chromium suite rerun: `6 passed (34.4s)`

The consecutive passing runs confirm the rotated refresh-token persistence is working.

## Security and Repo Hygiene

- Do **not** commit `.env`.
- Do **not** commit `playwright/.auth/*`; it contains auth cookies/tokens.
- `.gitignore` already ignores `.env` and `/playwright/.auth/`.
- Treat saved auth files as secrets equivalent to a logged-in session.
- Prefer dedicated QA/test accounts for saved state.
- Recreate auth state when credentials, permissions, or environment change.

## Troubleshooting

### Redirected to sign-in

- Check `STORAGE_STATE_PATH` is set in `.env`.
- Confirm `playwright/.auth/myrace-admin.json` exists.
- Run `node scripts/save-auth-state.js` to refresh the session.
- Check `BASE_URL` points to the same environment where the state was created.

### `Invalid session storage snapshot`

- Delete or regenerate `playwright/.auth/myrace-admin.session.json`.
- Re-run `node scripts/save-auth-state.js`.
- The fixture only requires the session snapshot when the file exists.

### Auth works alone but fails in parallel

- Ensure authenticated runs use `workers: 1`.
- Do not share one rotating refresh-token snapshot across concurrent workers/agents.

### Tests pass once then fail later

- The refresh token may have been rotated by another run or invalidated by logout/server-side expiry.
- Re-save auth state.

### Wrong environment

- Storage state is environment-specific (domain/cookies/origin). If `BASE_URL` changes, save a new state for that environment.

## Operational Recommendation

For local QA runs, keep this flow:

1. `node scripts/save-auth-state.js` whenever session is stale.
2. `npx playwright test --project=chromium` for authenticated smoke/regression checks.
3. Keep authenticated suite serial unless the app moves to a test-safe, non-rotating auth strategy or isolated test users/sessions per worker.