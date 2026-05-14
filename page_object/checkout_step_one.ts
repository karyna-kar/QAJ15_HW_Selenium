import { WebDriver } from 'selenium-webdriver';
import { BasePageLoggedIn } from './base_pageLoggedIn';

export class CheckoutStepOne extends BasePageLoggedIn {
    constructor(driver: WebDriver) {
      super(driver, 'https://www.saucedemo.com/checkout-step-one.html');
    }
}