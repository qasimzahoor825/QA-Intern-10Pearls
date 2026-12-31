const { expect } = require('@playwright/test');

class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('h1.pdp-mod-product-badge-title, .pdp-product-title, h1').first();
    this.price = page.locator('.pdp-price, .pdp-product-price span, [class*="pdp-price"]').first();
    this.freeShippingBadge = page.locator('text=/free shipping|free delivery/i').first();
  }

  async waitForLoaded() {
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page).toHaveURL(/\.html|\/products\//i);
    await expect(this.productTitle).toBeVisible();
  }

  async getTitle() {
    await this.waitForLoaded();
    return (await this.productTitle.innerText()).trim();
  }

  async hasFreeShipping() {
    await this.waitForLoaded();
    return await this.freeShippingBadge.isVisible().catch(() => false);
  }

  async assertFreeShippingIfAvailable() {
    const visible = await this.hasFreeShipping();
    if (visible) {
      await expect(this.freeShippingBadge).toBeVisible();
      return { available: true };
    }
    return { available: false };
  }
}

module.exports = { ProductDetailsPage };

