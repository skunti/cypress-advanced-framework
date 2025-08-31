import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || "https://parabank.parasoft.com/parabank",
    setupNodeEvents(on, config) {
      require("allure-cypress/reporter")(on, config);
      return config;
    }
  },
  video: true,
  retries: 1,
  screenshotsFolder: "allure-results",
  videosFolder: "allure-results",
  reporter: "allure-cypress"
});
