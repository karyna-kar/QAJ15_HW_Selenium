import { By, until, WebDriver } from 'selenium-webdriver';

export class BasePage {
  protected driver: WebDriver;
  protected url: string;

  constructor(driver: WebDriver, url: string) {
    this.driver = driver;
    this.url = url;
  }

  async navigate() {
    if (!this.url) {
      throw new Error('URL is not defined');
    }
    await this.driver.get(this.url);
  }

  async quit() {
    await this.driver.quit();
  }

  async waitForPage(timeout = 5000): Promise<void> {
    await this.driver.wait(until.urlContains(this.url), timeout);
  }

  async waitForElement(locator: string, timeout = 5000) {
    const element = await this.driver.wait(until.elementLocated(By.css(locator)), timeout);
    await this.driver.wait(until.elementIsVisible(element), timeout);
    return element;
  }

  async getCurrentUrl(): Promise<string> {
    return await this.driver.getCurrentUrl();
  }

  async setAuthorizedCookies(username: string) {
    this.driver.manage().addCookie({
      name: 'session-username',
      value: username,
      domain: 'www.saucedemo.com',
      path: '/',
    });
  }
}
