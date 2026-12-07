const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "v6bjm1",
  e2e: {
    baseUrl: "http://localhost:8080",
    setupNodeEvents(on, config) {},
  },
});
