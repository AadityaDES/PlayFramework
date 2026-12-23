// pages/BasePage.js  — VERSION 1 (just shared waits, no logging yet)
import { ROUTES } from '../utils/constants/constants.js';

export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = "/") {
    await this.page.goto(path);
  }

  // Safe click: wait until visible, THEN click
  async click(locator) {
    await locator.waitFor({ state: "visible" });
    await locator.click();
  }

  // Safe fill: wait until visible, THEN type
  async fill(locator, text) {
    await locator.waitFor({ state: "visible" });
    await locator.fill(text);
  }

  async getText(locator) {
    await locator.waitFor({ state: "visible" });
    return (await locator.innerText()).trim();
  }
}

