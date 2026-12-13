import { defineConfig } from "@playwright/test";

const port = Number(process.env.TEST_PORT ?? 4672);
const url = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  snapshotPathTemplate:
    "{testDir}/../../../Plan/references/homepage/{arg}{ext}",
  updateSnapshots: "none",
  workers: 2,
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  use: {
    baseURL: url,
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: `pnpm exec next start -H 127.0.0.1 -p ${port}`,
    url,
    reuseExistingServer: false,
  },
});
