import { defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./e2e",
    testMatch: "**/*.e2e.ts",
    reporter: process.env.CI ? "github" : "list",
    use: {
        baseURL: "http://localhost:3000",
        trace: "retain-on-failure",
    },
    webServer: {
        command: process.env.CI ? "npm run build && npm run start" : "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
    },
});