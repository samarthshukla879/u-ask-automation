const { trace } = require("node:console");

module.exports = {
  testDir: './tests',
  timeout: 120000,
  retries: 0,
  workers: process.env.CI ? 1 : 3,
  expect: {
    timeout: 60000, 
  },
  reporter: [
    ['html', { outputFolder: 'reports/html' }],
    ['json', { outputFile: 'reports/report.json' }]
  ],
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: process.env.BASE_URL || 'https://beta-ask.u.ae/en/uask',
    actionTimeout: 30000,
    trace:'retain-on-failure',
  },

  projects: [
    {
    name: 'Desktop Chrome',
    use: {
      browserName: 'chromium',
      headless: true,
      viewport: null,
      launchOptions: {
        args: ['--start-maximized']
      }
    }
  },
    {
      name: 'Mobile',
      use: {
        viewport: { width: 390, height: 844 }
      }
    }
  ]
};
