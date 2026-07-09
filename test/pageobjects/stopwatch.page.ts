import Page from "./page.js";

const startButton =
  "//android.widget.Button[@resource-id='com.google.android.deskclock:id/fab']";
const stopwatchTab =
  "//android.widget.FrameLayout[@resource-id='com.google.android.deskclock:id/tab_menu_stopwatch']";
const lapButton =
  "//android.widget.ImageButton[@resource-id='com.google.android.deskclock:id/right_button']";
const resetButton =
  "//android.widget.ImageButton[@resource-id='com.google.android.deskclock:id/left_button']";

class Stopwatch extends Page {
  public async openStopwatchTab(): Promise<void> {
    await this.clickElement(stopwatchTab);
  }
  public async startStopwatch(): Promise<void> {
    await this.clickElement(startButton);
  }
  public async isLapButtonDisplayed(): Promise<boolean> {
    return this.isElementDisplayed(lapButton);
  }
  public async recordLap(): Promise<void> {
    await this.clickElement(lapButton);
  }
  public async resetStopwatch(): Promise<void> {
    await this.clickElement(resetButton);
  }
}

export default new Stopwatch();
