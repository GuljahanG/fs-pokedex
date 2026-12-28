const { defineConfig } = require('@playwright/test')

const baseURL = 'http://localhost:8080'

module.exports = defineConfig({
  testDir: './e2e-tests',

  expect: {
    timeout: 15000
  },

  use: {
    baseURL,
    browserName: 'chromium',
    channel: process.env.CI ? undefined : 'chrome'
  },

  webServer: {
    command: 'npx webpack serve --mode development --port 8080',
    url: baseURL,
    reuseExistingServer: !process.env.CI
  }
})