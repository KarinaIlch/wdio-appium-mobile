import Page from "./page.js";

const alarmTab =
  "//android.widget.FrameLayout[@resource-id='com.google.android.deskclock:id/tab_menu_alarm']";
const alarmRecyclerView =
  "//android.support.v7.widget.RecyclerView[@resource-id='com.google.android.deskclock:id/alarm_recycler_view']";
const alarmCard =
  "//android.view.ViewGroup[@resource-id='com.google.android.deskclock:id/alarm_card_layout']";
const alarmTimeText =
  "//android.widget.TextView[@resource-id='com.google.android.deskclock:id/digital_clock']";
const alarmToggleSwitch =
  "//android.widget.Switch[@resource-id='com.google.android.deskclock:id/onoff']";

class Alarm extends Page {
  public async openAlarmTab(): Promise<void> {
    await this.clickElement(alarmTab);
  }

  public async isAlarmListDisplayed(): Promise<boolean> {
    return this.isElementDisplayed(alarmRecyclerView);
  }
  public async getAlarmsCount(): Promise<number> {
    return this.getListSize(alarmCard);
  }
  public async getAllAlarmTimes(): Promise<string[]> {
    const count = await this.getAlarmsCount();
    const times: string[] = [];
    for (let i = 0; i < count; i++) {
      times.push(await this.getElementByIndexText(alarmTimeText, i));
    }
    return times;
  }
  public async isAlarmEnabled(index: number): Promise<boolean> {
    const switches = await this.getAllElements(alarmToggleSwitch);
    const checked = await switches[index].getAttribute("checked");
    return checked === "true";
  }
  public async toggleAlarmByIndex(index: number): Promise<void> {
    await this.clickElementByIndex(alarmToggleSwitch, index);
  }
  public async enableFirstAlarm(): Promise<void> {
    await this.toggleAlarmByIndex(0);
  }
}
export default new Alarm();
