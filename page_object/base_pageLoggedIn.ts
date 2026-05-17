import { until, WebDriver } from 'selenium-webdriver';
import { BasePage } from './base_page';
import { Footer } from './elements/footer';
import { Header } from './elements/header';

export class BasePageLoggedIn extends BasePage {
  readonly footer: Footer;
  readonly header: Header;

  constructor(driver: WebDriver, url: string) {
    super(driver, url);
    this.footer = new Footer(driver);
    this.header = new Header(driver);
  }

  async logOut() {
    await this.header.burgerMenu.openMenu();
    const logoutLink = await this.header.burgerMenu.logoutLink;
    await this.driver.wait(until.elementIsVisible(logoutLink),3000);
    await logoutLink.click();
  }
}
