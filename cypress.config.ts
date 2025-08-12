import { defineConfig } from "cypress";
const { cypressConfig } = require('@axe-core/watcher');

const API_KEY = process.env["AXE_API_KEY"]

module.exports = defineConfig(  
  cypressConfig({
    axe: {
      apiKey: API_KEY
    },
    // Your existing Cypress configuration code here
    e2e: {
      baseUrl: "http://localhost:4200",
      specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
      supportFile: "cypress/support/e2e.{js,jsx,ts,tsx}",
      // setupNodeEvents(on, config) {
      //   // implement node event listeners here
      // },
    },
  })
);

