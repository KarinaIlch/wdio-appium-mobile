import allureReporter from "@wdio/allure-reporter";
import alarm from "../pageobjects/alarm.page.js";

describe("Alarm application", () => {
  before(async () => {
    allureReporter.addFeature("Alarm Page");
    allureReporter.addStory("Viewing and enabling alarms");
  });

  it("should display all alarms and enable the first one", async () => {
    allureReporter.startStep("Opening the Alarm tab");
    await alarm.openAlarmTab();
    allureReporter.endStep();

    allureReporter.startStep("Checking the alarms list is displayed");
    const isListDisplayed = await alarm.isAlarmListDisplayed();
    await expect(isListDisplayed).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Getting all alarm times");
    const alarmTimes = await alarm.getAllAlarmTimes();
    console.log(`Alarms found: ${alarmTimes.join(", ")}`);
    await expect(alarmTimes.length).toBeGreaterThan(0);
    allureReporter.endStep();

    allureReporter.startStep("Enabling the first alarm");
    await alarm.enableFirstAlarm();
    allureReporter.endStep();

    allureReporter.startStep("Checking the first alarm is enabled");
    await browser.waitUntil(
      async () => {
        return await alarm.isAlarmEnabled(0);
      },
      {
        timeout: 5000,
        interval: 500,
        timeoutMsg: "First alarm was not enabled after click",
      },
    );

    const isEnabled = await alarm.isAlarmEnabled(0);
    await expect(isEnabled).toBe(true);
    allureReporter.endStep();
  });
});
