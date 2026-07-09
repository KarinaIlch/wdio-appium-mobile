import allureReporter from "@wdio/allure-reporter";
import bedtime from "../pageobjects/bedtime.page.js";

describe("Bedtime application", () => {
  before(async () => {
    allureReporter.addFeature("Bedtime Page");
    allureReporter.addStory(
      "Selecting bedtime time, activating and dismissing",
    );
  });

  it("should select bedtime time, activate it and dismiss", async () => {
    allureReporter.startStep("Opening the Bedtime tab");
    await bedtime.openBedtimeTab();
    allureReporter.endStep();

    allureReporter.startStep("Selecting bedtime time");
    await bedtime.selectBedtimeTime();
    allureReporter.endStep();

    allureReporter.startStep("Activating bedtime");
    await bedtime.activateBedtime();
    allureReporter.endStep();

    allureReporter.startStep("Checking bedtime is activated");
    const isActivated = await bedtime.isBedtimeActivated();
    await expect(isActivated).toBe(true);
    allureReporter.endStep();

    allureReporter.startStep("Dismissing bottom sheet");
    await bedtime.dismissBottomSheet();
    allureReporter.endStep();
  });
});
