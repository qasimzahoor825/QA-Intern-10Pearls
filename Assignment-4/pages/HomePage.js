class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[type="search"], input[name="q"], input[placeholder*="Search"], input#q').first();
    this.searchButton = page.locator('button.search-box__button--1oH7, form[action*="catalog"] button, button:has-text("SEARCH")').first();
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.dismissOverlays();
    await this.searchInput.waitFor({ state: 'visible' });
  }

  async dismissOverlays() {
    const candidates = [
      this.page.getByRole('button', { name: /accept|allow|ok|got it|close/i }),
      this.page.locator('button[aria-label*="close" i]'),
      this.page.locator('.next-dialog-close')
    ];
    for (const locator of candidates) {
      try {
        if (await locator.first().isVisible({ timeout: 1500 })) {
          await locator.first().click({ timeout: 1500 });
        }
      } catch (_) {
      }
    }
  }

  async search(term) {
    await this.searchInput.fill(term);
    if (await this.searchButton.isVisible().catch(() => false)) {
      await this.searchButton.click();
    } else {
      await this.searchInput.press('Enter');
    }
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };

