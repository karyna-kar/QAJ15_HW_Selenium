import { By, until, WebDriver } from 'selenium-webdriver';

export class BurgerMenu {
  protected driver: WebDriver;

  private burgerMenuContainerLocator = '.bm-menu-wrap';
  private allItemLinkLocator = '[data-test="inventory-sidebar-link"]';
  private aboutLinkLocator = '[data-test="about-sidebar-link"]';
  private logoutLinkLocator = '[data-test="logout-sidebar-link"]';
  private resetLinkLocator = '[data-test="reset-sidebar-link"]';
  private closeButtonLocator = '#react-burger-cross-btn';
  private burgerMenuButtonLocator = '#react-burger-menu-btn';

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  get burgerMenuContainer() {
    return this.driver.findElement(By.css(this.burgerMenuContainerLocator));
  }

  private get allItemLink() {
    return this.burgerMenuContainer.then((container) =>
      container.findElements(By.css(this.allItemLinkLocator)),
    );
  }

  private get aboutLink() {
    return this.burgerMenuContainer.then((container) =>
      container.findElement(By.css(this.aboutLinkLocator)),
    );
  }

  get logoutLink() {
    return this.burgerMenuContainer.then((container) =>
      container.findElement(By.css(this.logoutLinkLocator)),
    );
  }

  private get resetLink() {
    return this.burgerMenuContainer.then((container) =>
      container.findElement(By.css(this.resetLinkLocator)),
    );
  }

  private get closeButton() {
    return this.burgerMenuContainer.then((container) =>
      container.findElement(By.css(this.closeButtonLocator)),
    );
  }

  private get burgerMenuButton() {
    return this.driver.findElement(By.css(this.burgerMenuButtonLocator));
  }

  async isMenuOpen() {
    try {
      const ariaHidden = await (await this.burgerMenuContainer).getAttribute('aria-hidden');

      return ariaHidden === 'false';
    } catch {
      return false;
    }
  }

  async openMenu() {
    if (!(await this.isMenuOpen())) {
      const menuButton = await this.burgerMenuButton;

      await this.driver.wait(until.elementIsVisible(menuButton), 3000);

      await this.driver.wait(until.elementIsEnabled(menuButton), 3000);

      await menuButton.click();
      await this.driver.wait(async () => {
        return await this.isMenuOpen();
      }, 3000);
      return;
    }
    throw new Error('Burger menu is alredy opened');
  }

  async closeMenu() {
    if (await this.isMenuOpen()) {
      const closeBtn = await this.closeButton;

      await this.driver.wait(until.elementIsVisible(closeBtn), 3000);

      await this.driver.wait(until.elementIsEnabled(closeBtn), 3000);

      await this.driver.executeScript('arguments[0].click();', closeBtn);

      await this.driver.wait(async () => {
        return !(await this.isMenuOpen());
      }, 3000);
    }
  }
}
