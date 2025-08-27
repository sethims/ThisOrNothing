import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createEsbuildPlugin from "@badeball/cypress-cucumber-preprocessor/esbuild";
import report from "multiple-cucumber-html-reporter";
import fs from "fs";


export default defineConfig({
  e2e: {
    specPattern: "**/*.feature",
    async setupNodeEvents(on, config) {
      const envName = config.env.configFile || "dev";
      const envConfigPath = `cypress/config/${envName}.json`;

      if (fs.existsSync(envConfigPath)) {
        const envConfig = JSON.parse(fs.readFileSync(envConfigPath, "utf-8"));
        config.env = { ...config.env, ...envConfig };
        config.baseUrl = envConfig.baseUrl;
      } else {
        console.warn(`⚠️ Env config file not found: ${envConfigPath}`);
      }

      // ✅ Enable cucumber JSON output for reporting
      config.env = {
        ...config.env,
        cucumberJson: {
          generate: true,
          outputFolder: "cypress/reports/cucumber-json",
          filePrefix: "",
          overwrite: true,
        },
      };

      // ✅ Load cucumber preprocessor plugin
      await addCucumberPreprocessorPlugin(on, config);

      // ✅ Use esbuild for .ts + .feature file bundling
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // ✅ Generate HTML report after test run
      on("after:run", () => {
        report.generate({
          jsonDir: "cypress/reports/cucumber-json",
          reportPath: "cypress/reports/html",
          metadata: {
            browser: { name: "chrome", version: "latest" },
            platform: { name: "windows", version: "10" },
          },
          customData: {
            title: "Run Info",
            data: [
              { label: "Project", value: "ThisOrNothing" },
              { label: "Release", value: "1.0.0" },
              { label: "Execution Time", value: new Date().toLocaleString() },
            ],
          },
        });
      });

      return config;
    },
  },
});
