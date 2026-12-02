import fs from "node:fs";
import { test as base, expect } from "@playwright/test";

type SessionStorageSnapshot = {
  origin: string;
  entries: Record<string, string>;
};

function isSessionStorageSnapshot(
  value: unknown,
): value is SessionStorageSnapshot {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const snapshot = value as Record<string, unknown>;
  return (
    typeof snapshot.origin === "string" &&
    typeof snapshot.entries === "object" &&
    snapshot.entries !== null &&
    Object.values(snapshot.entries).every(
      (entry) => typeof entry === "string",
    )
  );
}

function sessionStoragePathFor(statePath: string): string {
  return (
    process.env.SESSION_STORAGE_PATH ||
    statePath.replace(/\.json$/i, ".session.json")
  );
}

export const test = base.extend({
  page: async ({ page }, use) => {
    const statePath = process.env.STORAGE_STATE_PATH;
    const sessionStoragePath = statePath
      ? sessionStoragePathFor(statePath)
      : undefined;

    if (sessionStoragePath && fs.existsSync(sessionStoragePath)) {
      const rawSnapshot = JSON.parse(
        fs.readFileSync(sessionStoragePath, "utf8"),
      ) as unknown;

      if (!isSessionStorageSnapshot(rawSnapshot)) {
        throw new Error(
          `Invalid session storage snapshot: ${sessionStoragePath}`,
        );
      }

      await page.addInitScript((snapshot) => {
        if (window.location.origin === snapshot.origin) {
          for (const [key, value] of Object.entries(snapshot.entries)) {
            window.sessionStorage.setItem(key, value);
          }
        }
      }, rawSnapshot);
    }

    await use(page);

    if (!statePath || page.isClosed()) {
      return;
    }

    try {
      const context = page.context();
      await context.storageState({ path: statePath });

      if (sessionStoragePath) {
        const snapshot = await page.evaluate(() => ({
          origin: window.location.origin,
          entries: Object.fromEntries(
            Array.from({ length: window.sessionStorage.length }, (_, index) => {
              const key = window.sessionStorage.key(index);
              return [
                key,
                key === null ? "" : window.sessionStorage.getItem(key) ?? "",
              ];
            }),
          ),
        }));

        fs.writeFileSync(
          sessionStoragePath,
          JSON.stringify(snapshot, null, 2),
        );
      }
    } catch {
      return;
    }
  },
});

export { expect };
