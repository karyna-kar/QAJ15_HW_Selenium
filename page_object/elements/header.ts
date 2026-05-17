import { By, WebDriver } from 'selenium-webdriver';
import { BurgerMenu } from './burgerMenu';

export class Header {
  protected driver: WebDriver;
  public burgerMenu: BurgerMenu;

  private headerContainerLocator = '.header_label';
  private appLogoLocator = '.app_logo';
  private shoppingCartLinkLocator = '[data-test="shopping-cart-link"]';
  private shoppingCartCounterLocator = '[data-test="shopping-cart-badge"]';


  constructor(driver: WebDriver) {
    this.driver = driver;
    this.burgerMenu = new BurgerMenu (driver);
  }

  private get headerContainer() {
    return this.driver.findElement(By.css(this.headerContainerLocator));
  }

  get appLogo() {
     return this.headerContainer.then((container) =>
      container.findElement(By.css(this.appLogoLocator)),
    );
  }

  private get shoppingCartLink() {
    return this.headerContainer.then((container) =>
      container.findElements(By.css(this.shoppingCartLinkLocator)),
    );
  }

  get shoppingCartCounter() {
      return this.driver.findElement(By.css(this.shoppingCartCounterLocator));
  }
}
