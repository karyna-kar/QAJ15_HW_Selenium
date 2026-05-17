import 'chromedriver';
import { ThenableWebDriver } from 'selenium-webdriver';
import { LoginPage } from './login_page';
import { InventoryPage } from './inventory_page';
import { CartPage } from './cart_page';
import { CheckoutStepOne } from './checkout_step_one';

export class SwagLabs {
  readonly loginPage: LoginPage;
  readonly inventoryPage: InventoryPage;
  readonly cartPage: CartPage;
  readonly checkoutStepOne: CheckoutStepOne;

  constructor(driver : ThenableWebDriver) {
    this.loginPage = new LoginPage(driver);
    this.inventoryPage = new InventoryPage(driver);
    this.cartPage = new CartPage(driver);
    this.checkoutStepOne = new CheckoutStepOne(driver);
  }
}