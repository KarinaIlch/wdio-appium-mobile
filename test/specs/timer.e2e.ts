import allureReporter from "@wdio/allure-reporter";
import timer from "../pageobjects/timer.page.js";

describe("Timer application", () => {
  before(async () => {
    allureReporter.addFeature("Timer Page");
    allureReporter.addStory("Setting, starting, pausing and resetting a timer");
  });

  it("should set timer to 15 minutes, start it, pause it and reset it", async () => {
    allureReporter.startStep("Opening the Timer tab");
    await timer.openTimerTab();
    allureReporter.endStep();

    allureReporter.startStep("Entering 15 minutes on the timer setup screen");
    await timer.enterMinutes(15);
    allureReporter.endStep();

    allureReporter.startStep("Starting the timer");
    await timer.startTimer();
    allureReporter.endStep();

    allureReporter.startStep("Checking the timer is running");
    const isRunning = await timer.isPlayPauseDisplayed();
    await expect(isRunning).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Pausing the timer");
    await timer.pauseTimer();
    allureReporter.endStep();

    allureReporter.startStep(
      "Checking the Reset button is displayed after pausing",
    );
    const isResetDisplayed = await timer.isResetButtonDisplayed();
    await expect(isResetDisplayed).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Resetting the timer");
    await timer.resetTimer();
    allureReporter.endStep();

    allureReporter.startStep("Deleting the timer to leave a clean state");
    await timer.deleteTimer();
    allureReporter.endStep();
  });
});
