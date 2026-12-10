import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 90_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3010",
    trace: "on-first-retry",
  },
  webServer: {
    command: process.env.ITIHASA_E2E_LOCAL_EDITORIAL
      ? "node node_modules/next/dist/bin/next dev --port 3010 --hostname 127.0.0.1"
      : "node node_modules/next/dist/bin/next start --port 3010 --hostname 127.0.0.1",
    env: { NEXT_PUBLIC_ENABLE_LOCAL_EDITORIAL: process.env.ITIHASA_E2E_LOCAL_EDITORIAL ? "true" : "false" },
    url: "http://127.0.0.1:3010",
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
  ],
});
