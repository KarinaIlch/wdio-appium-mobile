import Page from "./page.js";

const clockTitle = "//android.widget.TextView[@text='Clock']";

class Clock extends Page {
  public async isClockTitleDisplayed(): Promise<boolean> {
    return this.isElementDisplayed(clockTitle);
  }

  public async waitUntilClockTitleDisplayed(): Promise<void> {
    await this.waitUntilElementDisplayed(clockTitle, 10000);
  }

  public async getClockTitleText(): Promise<string> {
    return this.getElementText(clockTitle);
  }
}

export default new Clock();
