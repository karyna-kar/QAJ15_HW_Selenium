import { By, until, WebDriver, WebElement } from 'selenium-webdriver';
import { BasePageLoggedIn } from './base_pageLoggedIn';

export class InventoryPage extends BasePageLoggedIn {
  private inventoryItemsLocator = '.inventory_item';
  private pageTitleLocator = '.title';

  constructor(driver: WebDriver) {
    super(driver, 'https://www.saucedemo.com/inventory.html');
  }

  get inventoryItems() {
    return this.driver.findElements(By.css(this.inventoryItemsLocator));
  }

  get pageTitle() {
    return this.driver.findElement(By.css(this.pageTitleLocator));
  }

  async addRandomItemToTheCart() {
    await this.waitForElement(this.inventoryItemsLocator);
    const allItems = await this.driver.findElements(By.css(this.inventoryItemsLocator));
    const count = allItems.length;
    const randomIndex = Math.floor(Math.random() * count);
    const randomItem = allItems[randomIndex];
    const addButton = await randomItem.findElement(By.css('button'));
    await this.driver.wait(until.elementIsVisible(addButton), 3000);
    await addButton.click();
    return randomItem;
  }

  async getItemRemoveButton(randomItem: WebElement): Promise<WebElement> {
    await this.driver.wait(async () => {
      try {
        const button = await randomItem.findElement(By.css('[data-test^="remove-"]'));

        return await button.isDisplayed();
      } catch {
        return false;
      }
    }, 3000);

    return await randomItem.findElement(By.css('[data-test^="remove-"]'));
  }

  async getItemAddButton(randomItem: WebElement): Promise<WebElement> {
    return (await this.driver.wait(async () => {
      try {
        const button = await randomItem.findElement(By.css('[data-test^="add-to-cart-"]'));

        return (await button.isDisplayed()) ? button : false;
      } catch {
        return false;
      }
    }, 3000)) as WebElement;
  }
}
