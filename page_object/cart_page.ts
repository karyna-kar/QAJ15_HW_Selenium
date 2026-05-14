import { By, WebDriver } from 'selenium-webdriver';
import { BasePageLoggedIn } from './base_pageLoggedIn';

export class CartPage extends BasePageLoggedIn {
  private pageTitleLocator = '.title';
  private continueShoppingButtonLocator = '[data-test="continue-shopping"]';
  private checkoutButtonLocator = '[data-test="checkout"]';
  private cartListLocator = '[data-test="inventory-item"]';
  private deleteButtonsLocator = '[data-test^="remove-"]';

  constructor(driver: WebDriver) {
    super(driver, 'https://www.saucedemo.com/cart.html');
  }

  get pageTitle() {
    return this.driver.findElement(By.css(this.pageTitleLocator));
  }

  get continueShoppingButton() {
    return this.driver.findElement(By.css(this.continueShoppingButtonLocator));
  }

  get checkoutButton() {
    return this.waitForElement(this.checkoutButtonLocator);
  }

  get cartList() {
    return this.driver.findElements(By.css(this.cartListLocator));
  }

  get deleteButtons() {
    return this.driver.findElements(By.css(this.deleteButtonsLocator));
  }

  async addSeveralItems(ids: number[]) {
    await this.driver.executeScript(
      'window.localStorage.setItem(arguments[0], arguments[1]);',
      'cart-contents',
      JSON.stringify(ids),
    );

    await this.driver.navigate().refresh();
  }
}
