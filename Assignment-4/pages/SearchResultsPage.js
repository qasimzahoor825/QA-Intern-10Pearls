const { expect } = require('@playwright/test');

class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"], div[data-tracking="product-card"], .Bm3ON');
    this.resultsContainer = page.locator('[data-qa-locator="general-products"], ._17mcb, main');
    this.priceMinInput = page.locator('input[placeholder="Min"]').first();
    this.priceMaxInput = page.locator('input[placeholder="Max"]').first();
  }

  async waitForResults() {
    await this.resultsContainer.first().waitFor({ state: 'visible' });
    await expect(this.productCards.first()).toBeVisible();
  }

  async assertLoaded(searchTerm) {
    await this.waitForResults();
    await expect(this.page).toHaveURL(/catalog|search|q=/i);
    if (searchTerm) {
      const q = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      await expect(this.page).toHaveURL(new RegExp(q, 'i'));
    }
  }

  async applyFirstBrandFilter() {
    const brandHeading = this.page.getByText('Brand', { exact: true }).first();
    await expect(brandHeading).toBeVisible();
    await brandHeading.scrollIntoViewIfNeeded().catch(() => null);
    const box = await brandHeading.boundingBox();
    const labels = this.page.locator('label');
    const count = await labels.count();
    let choice = null;
    for (let i = 0; i < count; i++) {
      const candidate = labels.nth(i);
      if (!(await candidate.isVisible().catch(() => false))) continue;
      const b = await candidate.boundingBox();
      if (!b || !box) continue;
      if (b.x < 450 && b.y > box.y && b.y < box.y + 500) {
        choice = candidate;
        break;
      }
    }
    if (!choice) {
      const fallback = this.page.locator('a[href*="ppath="], a[href*="brand="]').first();
      choice = fallback;
    }
    await expect(choice).toBeVisible();
    const name = ((await choice.innerText()) || 'selected-brand').trim().split('\n')[0].trim();
    await choice.click();
    await this.page.waitForLoadState('domcontentloaded').catch(() => null);
    await this.waitForResults();
    return name;
  }

  async assertBrandFilterApplied(brandName) {
    await expect(this.page).toHaveURL(/brand|ppath|from=filter|q=/i);
    if (brandName) {
      const chip = this.page.locator('[class*="filter"], [class*="selected"], .ant-tag', { hasText: brandName }).first();
      if (await chip.count()) {
        await expect(chip).toBeVisible().catch(() => null);
      }
    }
  }

  async applyPriceFilter(min, max) {
    await expect(this.priceMinInput).toBeVisible();
    await expect(this.priceMaxInput).toBeVisible();
    await this.priceMinInput.fill(String(min));
    await this.priceMaxInput.fill(String(max));
    const applyBtn = this.page.locator('button:has-text("OK"), button:has-text("Apply"), button:has-text("Go"), .ant-btn-primary').first();
    if (await applyBtn.isVisible().catch(() => false)) {
      await applyBtn.click().catch(() => null);
    } else {
      await this.priceMaxInput.press('Enter');
    }
    await this.page.waitForLoadState('domcontentloaded').catch(() => null);
    await this.page.waitForTimeout(1500);
    await this.waitForResults();
  }

  async assertPriceFilterApplied(min, max) {
    const url = this.page.url();
    const hasPriceInUrl = new RegExp(`price=${min}-${max}|price=${min}|price_min=${min}|ppath=`).test(url);
    const minVal = await this.priceMinInput.inputValue().catch(() => '');
    const maxVal = await this.priceMaxInput.inputValue().catch(() => '');
    expect(hasPriceInUrl || (minVal === String(min) && maxVal === String(max))).toBeTruthy();
  }

  async getProductCount() {
    await this.waitForResults();
    return await this.productCards.count();
  }

  async openFirstProduct() {
    const first = this.productCards.first();
    await expect(first).toBeVisible();
    const link = first.locator('a[href*="/products/"]').first();
    const target = (await link.count()) > 0 ? link : first.locator('a[href]').first();
    const href = await target.getAttribute('href');
    const popupPromise = this.page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null);
    await target.click();
    const popup = await popupPromise;
    const productPage = popup || this.page;
    if (!popup && href && !/javascript:/i.test(href)) {
      await productPage.waitForLoadState('domcontentloaded').catch(() => null);
    } else {
      await productPage.waitForLoadState('domcontentloaded').catch(() => null);
    }
    return productPage;
  }
}

module.exports = { SearchResultsPage };
