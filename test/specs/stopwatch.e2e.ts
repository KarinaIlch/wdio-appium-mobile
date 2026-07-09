import allureReporter from "@wdio/allure-reporter";
import stopwatch from "../pageobjects/stopwatch.page.js";

describe("Stopwatch application", () => {
  before(async () => {
    allureReporter.addFeature("Stopwatch Page");
    allureReporter.addStory(
      "Starting, recording a lap and resetting the stopwatch",
    );
  });

  it("should start the stopwatch, record a lap and reset it", async () => {
    allureReporter.startStep("Opening the Stopwatch tab");
    await stopwatch.openStopwatchTab();
    allureReporter.endStep();

    allureReporter.startStep("Starting the stopwatch");
    await stopwatch.startStopwatch();
    allureReporter.endStep();

    allureReporter.startStep("Checking the Lap button is displayed");
    const isLapDisplayed = await stopwatch.isLapButtonDisplayed();
    await expect(isLapDisplayed).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Recording a lap");
    await stopwatch.recordLap();
    allureReporter.endStep();

    allureReporter.startStep("Resetting the stopwatch");
    await stopwatch.resetStopwatch();
    allureReporter.endStep();
  });
});
