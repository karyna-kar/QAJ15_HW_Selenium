import 'chromedriver';
import { expect } from 'chai';
import { SwagLabs } from '../page_object/page-factory';
import 'dotenv/config';
import { Builder } from 'selenium-webdriver';

describe('Login page', () => {
  const chromeDriver = new Builder().forBrowser('chrome').build();
  const swagLabs = new SwagLabs(chromeDriver);
  const username = process.env.TEST_USERNAME as string;
  const password = process.env.TEST_PASSWORD as string;

  before(async () => {
    await swagLabs.loginPage.navigate();
  });

  after(async () => {
    await swagLabs.loginPage.quit();
  });

  it('Verify mandatory inputs', async () => {
    await swagLabs.loginPage.loginButton.click();
    expect(await swagLabs.loginPage.errorMessage.getText()).to.equal(
      'Epic sadface: Username is required',
    );
  });

  it('Verify login with invalid credentials', async () => {
    await swagLabs.loginPage.login('test', 'test');
    const errorMessage = await swagLabs.loginPage.errorMessage;
    expect(await errorMessage.isDisplayed()).to.be.true;
    expect(await errorMessage.getText()).to.equal(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  it('Verify successful login with standard_user', async () => {
    await swagLabs.loginPage.login(username, password);
    await swagLabs.inventoryPage.waitForPage();
    expect(await swagLabs.inventoryPage.getCurrentUrl()).to.equal(
      'https://www.saucedemo.com/inventory.html',
    );
  });
});
