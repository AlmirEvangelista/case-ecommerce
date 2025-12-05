const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: false
  },

  e2e: {
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,
    baseUrl: 'https://www.advantageonlineshopping.com/#/',

    setupNodeEvents(on, config) {
      return config;
    },
  },
});
