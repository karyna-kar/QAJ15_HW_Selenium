import { By, WebDriver } from 'selenium-webdriver';
import { BasePage } from './base_page';

export class LoginPage extends BasePage {
  private userNameInputLocator = 'input#user-name';
  private passwordInputLocator = 'input#password';
  private loginButtonLocator = '[data-test="login-button"]';
  private errorMessageLocator = '[data-test="error"]';

  constructor(driver: WebDriver) {
    super(driver, 'https://www.saucedemo.com/');
  }

  get userNameInput() {
    return this.driver.findElement(By.css(this.userNameInputLocator));
  }

  get passwordInput() {
    return this.driver.findElement(By.css(this.passwordInputLocator));
  }

  get loginButton() {
    return this.driver.findElement(By.css(this.loginButtonLocator));
  }

  get errorMessage() {
    return this.driver.findElement(By.css(this.errorMessageLocator));
  }

  async login(username: string, password: string) {
    await this.userNameInput.clear();
    await this.userNameInput.sendKeys(username);
    await this.passwordInput.clear();
    await this.passwordInput.sendKeys(password);
    await this.loginButton.click();
  }
}
