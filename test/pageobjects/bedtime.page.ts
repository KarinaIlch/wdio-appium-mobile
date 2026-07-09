import Page from "./page.js";

const bedtimeTab =
  "//android.widget.FrameLayout[@resource-id='com.google.android.deskclock:id/tab_menu_bedtime']";
const bedtimeClock =
  "//android.widget.TextView[@resource-id='com.google.android.deskclock:id/bedtime_clock']";
const toggleSwitch =
  "//android.widget.Switch[@resource-id='com.google.android.deskclock:id/toggle_switch']";
const touchOutside =
  "//android.view.View[@resource-id='com.google.android.deskclock:id/touch_outside']";

class Bedtime extends Page {
  public async openBedtimeTab(): Promise<void> {
    await this.clickElement(bedtimeTab);
  }

  public async selectBedtimeTime(): Promise<void> {
    await this.clickElement(bedtimeClock);
  }

  public async activateBedtime(): Promise<void> {
    await this.clickElement(toggleSwitch);
  }

  public async isBedtimeActivated(): Promise<boolean> {
    return this.isElementDisplayed(toggleSwitch);
  }

  public async dismissBottomSheet(): Promise<void> {
    await this.clickElement(touchOutside);
  }
}

export default new Bedtime();
