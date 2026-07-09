import Page from "./page.js";

const timerSetupDigit = (digit: string): string =>
  `//android.widget.Button[@resource-id='com.google.android.deskclock:id/timer_setup_digit_${digit}']`;

const fabButton =
  "//android.widget.Button[@resource-id='com.google.android.deskclock:id/fab']";
const playPauseButton =
  "//android.widget.Button[@resource-id='com.google.android.deskclock:id/play_pause']";
const secondaryButton =
  "//android.widget.Button[@resource-id='com.google.android.deskclock:id/secondary_button']";
const tertiaryButton =
  "//android.widget.Button[@resource-id='com.google.android.deskclock:id/tertiary_button']";
const timerTab =
  "//android.widget.FrameLayout[@resource-id='com.google.android.deskclock:id/tab_menu_timer']";

class Timer extends Page {
  public async openTimerTab(): Promise<void> {
    await this.clickElement(timerTab);
  }

  public async enterDigit(digit: string): Promise<void> {
    await this.clickElement(timerSetupDigit(digit));
  }

  public async enterMinutes(minutes: number): Promise<void> {
    // Цифри заповнюють екран справа, тому для N хвилин тиснемо
    // цифри N, а потім "00" для секунд (наприклад 15 -> "1500" -> 15:00)
    const digits = `${minutes}00`;
    for (const digit of digits) {
      await this.enterDigit(digit);
    }
  }

  public async startTimer(): Promise<void> {
    await this.clickElement(fabButton);
  }

  public async isPlayPauseDisplayed(): Promise<boolean> {
    return this.isElementDisplayed(playPauseButton);
  }

  public async pauseTimer(): Promise<void> {
    await this.clickElement(playPauseButton);
  }

  public async isResetButtonDisplayed(): Promise<boolean> {
    return this.isElementDisplayed(secondaryButton);
  }

  public async resetTimer(): Promise<void> {
    await this.clickElement(secondaryButton);
  }

  public async deleteTimer(): Promise<void> {
    await this.clickElement(tertiaryButton);
  }
}

export default new Timer();
