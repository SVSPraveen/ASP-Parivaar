import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, defineConfig, devices } from "@playwright/test";

const hasBundledChromium = fs.existsSync(chromium.executablePath());
const systemEdgePath =
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const systemChromePath =
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function resolveBrowserChannel(): "chrome" | "msedge" | undefined {
  if (hasBundledChromium) return undefined;
  if (fs.existsSync(systemChromePath)) return "chrome";
  if (fs.existsSync(systemEdgePath)) return "msedge";
  return undefined;
}

const browserChannel = resolveBrowserChannel();
const e2eDataDir = path.join(os.tmpdir(), "asp-parivaar-e2e-data");

const backendBootScript =
  "const fs=require('fs'),d=process.env.DATA_DIR;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});const a=require('./backend/server.js');a.initStorage();a.listen(5000,()=>console.log('E2E backend listening on http://localhost:5000'));";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(browserChannel ? { channel: browserChannel } : {}),
      },
    },
  ],
  webServer: [
    {
      command: `node -e "${backendBootScript}"`,
      env: {
        DATA_DIR: e2eDataDir,
        PORT: "5000",
        NODE_ENV: "development",
        ADMIN_PIN: "asp2025",
      },
      url: "http://localhost:5000/api/health",
      reuseExistingServer: false,
      timeout: 30_000,
    },
    {
      command: "npx next start -p 3000",
      url: "http://localhost:3000",
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
