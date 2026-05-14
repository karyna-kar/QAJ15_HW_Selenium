import 'chromedriver';
import { expect } from 'chai';
import { SwagLabs } from '../page_object/page-factory';
import 'dotenv/config';
import { Builder } from 'selenium-webdriver';

describe('Cart page', () => {
  const chromeDriver = new Builder().forBrowser('chrome').build();
  const swagLabs = new SwagLabs(chromeDriver);
  const username = process.env.TEST_USERNAME as string;

  before(async () => {
    await swagLabs.cartPage.setAuthorizedCookies(username);
    await swagLabs.cartPage.navigate();
  });

  beforeEach(async () => {
    await swagLabs.cartPage.navigate();
  });

  after(async () => {
    await swagLabs.cartPage.quit();
  });

  it('Verify title', async () => {
    const title = await swagLabs.cartPage.pageTitle.getText();
    expect(title).to.equal('Your Cart');
  });

  it('Verify footer', async () => {
    const socialLinks = await swagLabs.cartPage.footer.socialIconLinks;
    expect(socialLinks.length).to.equal(3);

    const twitterHref = await (
      await swagLabs.cartPage.footer.socialIconTwitter
    ).getAttribute('href');

    expect(twitterHref).to.equal('https://twitter.com/saucelabs');

    const facebookHref = await (
      await swagLabs.cartPage.footer.socialIconFacebook
    ).getAttribute('href');

    expect(facebookHref).to.equal('https://www.facebook.com/saucelabs');

    const linkedinHref = await (
      await swagLabs.cartPage.footer.socialIconlinkedin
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

  it('Verify Continue Button', async () => {
    const continueShoppingButton = await swagLabs.cartPage.continueShoppingButton;
    await continueShoppingButton.click();
    const url = await swagLabs.inventoryPage.getCurrentUrl();
    expect(url).to.equal('https://www.saucedemo.com/inventory.html');
  });

  it('Verify Checkout Button - with not empty cart', async () => {
    await swagLabs.cartPage.addSeveralItems([4, 0]);
    const checkoutButton = await swagLabs.cartPage.checkoutButton;
    await checkoutButton.click();
    const url = await swagLabs.inventoryPage.getCurrentUrl();
    expect(url).to.equal('https://www.saucedemo.com/checkout-step-one.html');
  });

  it('Verify Checkout Button - with empty cart', async () => {
    const checkoutButton = await swagLabs.cartPage.checkoutButton;
    await checkoutButton.click();
    const url = await swagLabs.inventoryPage.getCurrentUrl();
    expect(url).to.equal('https://www.saucedemo.com/checkout-step-one.html');
  });

  it('Verify deleting item from cart', async () => {
    await swagLabs.cartPage.addSeveralItems([4, 0]);
    let cartList = await swagLabs.cartPage.cartList;
    expect(cartList.length).to.equal(2);
    const deleteButtons = await swagLabs.cartPage.deleteButtons;
    await deleteButtons[0].click();
    cartList = await swagLabs.cartPage.cartList;
    expect(cartList.length).to.equal(1);
  });
});
