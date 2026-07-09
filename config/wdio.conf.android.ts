import { config as sharedConfig } from "./wdio.conf.js";
import dotenv from "dotenv";

dotenv.config();

export const config = {
  ...sharedConfig,

  hostname: "127.0.0.1",
  port: 4723,
  path: "/",

  maxInstances: 1,

  services: ["appium"],

  appium: {
    args: [
      "--allow-insecure=uiautomator2:chromedriver_autodownload",
      "--relaxed-security",
      "--session-override",
      "--log-level",
      "error:info",
    ],
    command: "appium",
    logPath: "./appium.log",
    timeout: 300000,
    killTimeout: 30000,
    killSignal: "SIGTERM",
    forceKillTimeout: 10000,
  },

  capabilities: [
    {
      "appium:platformName": "Android",
      "appium:deviceName": "emulator-5554",
      "appium:platformVersion": "13",
      "appium:automationName": "UiAutomator2",

      "appium:appPackage": "com.google.android.deskclock",
      "appium:appActivity": "com.android.deskclock.DeskClock",

      "appium:newCommandTimeout": 300,
      "appium:adbExecTimeout": 120000,
      "appium:uiautomator2ServerLaunchTimeout": 120000,
      "appium:uiautomator2ServerInstallTimeout": 120000,

      "appium:noReset": true,
      "appium:fullReset": false,
      "appium:clearSystemFiles": true,
      "appium:sessionTimeout": 600000,
      "appium:eventTimings": true,
      "appium:printPageSourceOnFindFailure": true,
      "appium:ignoreHiddenApiPolicyError": true,
    },
  ],
};
