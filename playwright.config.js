// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout:70000,
  expect: {
    timeout:70000,
  },
  reporter: 'html',

  use: {
    browserName:'chromium',
    headless:false,
    trace:'on',
    //video: 'on', 
    // screenshot: 'only-on-failure',
  },

});

module.exports = config

