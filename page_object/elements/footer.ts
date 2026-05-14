import { By, WebDriver } from 'selenium-webdriver';

export class Footer {
  protected driver: WebDriver;
  private footerContainerLocator = '.footer';
  private socialIconLinksLocator = '.social a';
  private socialIconTwitterLocator = '[data-test="social-twitter"]';
  private socialIconFacebookLocator = '[data-test="social-facebook"]';
  private socialIconLinkedinLocator = '[data-test="social-linkedin"]';
  private copyRightTextLocator = '.footer_copy';

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  private get footerContainer() {
    return this.driver.findElement(By.css(this.footerContainerLocator));
  }

  get socialIconLinks() {
    return this.footerContainer.then((container) =>
      container.findElements(By.css(this.socialIconLinksLocator)),
    );
  }

  get socialIconTwitter() {
    return this.footerContainer.then((container) =>
      container.findElement(By.css(this.socialIconTwitterLocator)),
    );
  }

  get socialIconFacebook() {
    return this.footerContainer.then((container) =>
      container.findElement(By.css(this.socialIconFacebookLocator)),
    );
  }

  get socialIconlinkedin() {
    return this.footerContainer.then((container) =>
      container.findElement(By.css(this.socialIconLinkedinLocator)),
    );
  }

  private get copyRightText() {
    return this.footerContainer.then((container) =>
      container.findElement(By.css(this.copyRightTextLocator)),
    );
  }
}
