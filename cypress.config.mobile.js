module.exports = {
  allowCypressEnv: false,
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 375,
    viewportHeight: 812,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};
