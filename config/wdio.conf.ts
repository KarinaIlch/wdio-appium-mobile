import type { Options } from "@wdio/types";
import allureReporter from "@wdio/allure-reporter";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const screenshotDir = path.join(process.cwd(), "allure-results", "screenshots");

if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

export const config: Options.Testrunner = {
  runner: "local",

  specs: ["./../test/specs/**/*.ts"],
  exclude: [],

  maxInstances: 1,
  logLevel: "warn",
  bail: 0,

  waitforTimeout: 10000,
  connectionRetryTimeout: 300000,
  connectionRetryCount: 5,

  framework: "mocha",

  specFileRetries: 1,
  specFileRetriesDelay: 3,
  specFileRetriesDeferred: false,

  reporters: [
    "spec",
    [
      "junit",
      {
        outputDir: "./reporters/junit-results",
      },
    ],
    [
      "json",
      {
        outputDir: "./reporters/json-results",
      },
    ],
    [
      "allure",
      {
        outputDir: "./reporters/allure-results",
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  mochaOpts: {
    ui: "bdd",
    timeout: 120000,
  },

  beforeSession: async function (_config, capabilities, _specs, cid) {
    console.log("Starting new session for worker:", cid);
    console.log("Session capabilities:", JSON.stringify(capabilities, null, 2));

    await new Promise((resolve) => setTimeout(resolve, 2000));
  },

  before: async function () {
    console.log("Session started successfully");
  },

  afterTest: async function (
    test,
    _context,
    { error, duration, passed, retries },
  ) {
    if (!passed) {
      console.log(`Test failed: ${test.title}`);
      console.log(`Error: ${error ? error.message : "Unknown error"}`);
      console.log(`Duration: ${duration}ms`);

      if (retries) {
        console.log(`Retries: ${retries.attempts}/${retries.limit}`);
      }

      try {
        allureReporter.addAttachment(
          "Failure Info",
          `Test failed: ${test.title}\nError: ${
            error ? error.message : "Unknown error"
          }`,
          "text/plain",
        );
      } catch (debugError) {
        const message =
          debugError instanceof Error ? debugError.message : String(debugError);

        console.log("Failed to capture debug information:", message);
      }
    }
  },

  afterSession: async function () {
    console.log("Session terminated, cleaning up...");

    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log("Session cleanup completed");
  },
};
