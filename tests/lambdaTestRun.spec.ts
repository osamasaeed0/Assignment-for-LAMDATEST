import { defineConfig, devices } from '@playwright/test';

const LT_USERNAME = process.env.LT_USERNAME || 'YOUR_LAMBDATEST_USERNAME';
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY || 'YOUR_LAMBDATEST_ACCESS_KEY';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0,
  reporter: [['list'], ['html']],
  use: {
    video: 'on',
    screenshot: 'only-on-failure',
    trace: 'on',
  },
  projects: [
    {
      name: 'Win10-Chromium',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        viewport: { width: 1280, height: 720 },
        launchOptions: { slowMo: 50 },
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
            browserName: 'chromium',
            browserVersion: 'latest',
            platform: 'Windows 10',
            name: 'LambdaTest Playwright Build',
            build: 'Playwright 101',
            network: true,
            video: true,
            console: true,
            visual: true,
            username: LT_USERNAME,
            accessKey: LT_ACCESS_KEY
          }))}`
        }
      }
    },
    {
      name: 'macOS-Firefox',
      use: {
        browserName: 'firefox',
        viewport: { width: 1280, height: 720 },
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
            browserName: 'firefox',
            browserVersion: 'latest',
            platform: 'macOS Catalina',
            name: 'LambdaTest Playwright Build',
            build: 'Playwright 101',
            network: true,
            video: true,
            console: true,
            visual: true,
            username: LT_USERNAME,
            accessKey: LT_ACCESS_KEY
          }))}`
        }
      }
    }
  ]
});
