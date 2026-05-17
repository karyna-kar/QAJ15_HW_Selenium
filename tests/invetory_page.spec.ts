import 'chromedriver';
import { expect } from 'chai';
import { SwagLabs } from '../page_object/page-factory';
import 'dotenv/config';
import { Builder } from 'selenium-webdriver';

describe('Inventory page', () => {
  const chromeDriver = new Builder().forBrowser('chrome').build();
  const swagLabs = new SwagLabs(chromeDriver);
  const username = process.env.TEST_USERNAME as string;

  before(async () => {
    await swagLabs.inventoryPage.setAuthorizedCookies(username);
    await swagLabs.inventoryPage.navigate();
  });

  after(async () => {
    await swagLabs.inventoryPage.quit();
  });

  it('Verify footer', async () => {
    const socialLinks = await swagLabs.inventoryPage.footer.socialIconLinks;
    expect(socialLinks.length).to.equal(3);

    const twitterHref = await (
      await swagLabs.inventoryPage.footer.socialIconTwitter
    ).getAttribute('href');

    expect(twitterHref).to.equal('https://twitter.com/saucelabs');

    const facebookHref = await (
      await swagLabs.inventoryPage.footer.socialIconFacebook
    ).getAttribute('href');

    expect(facebookHref).to.equal('https://www.facebook.com/saucelabs');

    const linkedinHref = await (
      await swagLabs.inventoryPage.footer.socialIconlinkedin
    ).getAttribute('href');

    expect(linkedinHref).to.equal('https://www.linkedin.com/company/sauce-labs/');
  });

  it('Verify header', async () => {
     const appLogo = await swagLabs.inventoryPage.header.appLogo;
    expect(await appLogo.getText()).to.be.equal('Swag Labs');
    await swagLabs.inventoryPage.header.burgerMenu.openMenu();
    expect(await swagLabs.inventoryPage.header.burgerMenu.isMenuOpen()).to.be.true;
    await swagLabs.inventoryPage.header.burgerMenu.closeMenu();
    expect(await swagLabs.inventoryPage.header.burgerMenu.isMenuOpen()).to.be.false;

    const itemsToBeAdded = [4, 0];
    await swagLabs.cartPage.addSeveralItems(itemsToBeAdded);
    const shoppingCartCounter = await swagLabs.inventoryPage.header.shoppingCartCounter;
    expect(await shoppingCartCounter.getText()).to.be.equal(itemsToBeAdded.length.toString());
  });

  it('Verify title', async () => {
    const title = await swagLabs.inventoryPage.pageTitle.getText();
    expect(title).to.equal('Products');
  });

  it('Verify number of items', async () => {
    const iteams = await swagLabs.inventoryPage.inventoryItems;
    expect(iteams.length).to.equal(6);
  });

  it('Verify adding item', async () => {
    const randomItem = await swagLabs.inventoryPage.addRandomItemToTheCart();
    const removeButton = await swagLabs.inventoryPage.getItemRemoveButton(randomItem);
    expect(await removeButton.isDisplayed()).to.be.true;

  });

  it('Verify deleting item', async () => {
    const randomItem = await swagLabs.inventoryPage.addRandomItemToTheCart();
    const removeButton = await swagLabs.inventoryPage.getItemRemoveButton(randomItem);
    await removeButton.click();
    const addButton = await swagLabs.inventoryPage.getItemAddButton(randomItem);
    expect(await addButton.isDisplayed()).to.be.true;
  });

  it('Verify logout', async () => {
    await swagLabs.inventoryPage.logOut();
    await swagLabs.loginPage.waitForPage();
    const url = await swagLabs.loginPage.getCurrentUrl();
    expect(url).to.equal('https://www.saucedemo.com/');
    const userNameInput = await swagLabs.loginPage.userNameInput;
    const userNameInputAttributeValue = await userNameInput.getAttribute('value');
    expect(userNameInputAttributeValue).to.equal('');

    const passwordInput = await swagLabs.loginPage.passwordInput;
    const passwordInputAttributeValue = await passwordInput.getAttribute('value');
    expect(passwordInputAttributeValue).to.equal('');
  });
});
