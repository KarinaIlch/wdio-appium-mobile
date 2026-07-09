import allureReporter from "@wdio/allure-reporter";
import clock from "../pageobjects/clock.page.js";

describe("Clock application", () => {
  before(async () => {
    allureReporter.addFeature("Clock Page");
    allureReporter.addStory("Viewing the Clock screen");
  });

  it("should display the Clock title", async () => {
    allureReporter.startStep("Waiting for the Clock title to load");
    await clock.waitUntilClockTitleDisplayed();
    allureReporter.endStep();

    allureReporter.startStep("Checking the Clock title is displayed");
    const isClockTitleDisplayed = await clock.isClockTitleDisplayed();
    console.log(`Clock title displayed: ${isClockTitleDisplayed}`);
    await expect(isClockTitleDisplayed).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Checking the Clock title text");
    const clockTitleText = await clock.getClockTitleText();
    console.log(`Clock title text: ${clockTitleText}`);
    await expect(clockTitleText).toBe("Clock");
    allureReporter.endStep();
  });
});
