const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');

test.describe('Daraz.pk - Search and Product Details', () => {
  test('search electronics, apply filters, and verify product details', async ({ page }) => {
    const homePage = new HomePage(page);
    const resultsPage = new SearchResultsPage(page);

    await homePage.goto();
    await expect(page).toHaveURL(/daraz\.pk/i);
    await expect(homePage.searchInput).toBeVisible();

    await homePage.search('electronics');
    await resultsPage.assertLoaded('electronics');

    const selectedBrand = await resultsPage.applyFirstBrandFilter();
    await resultsPage.assertBrandFilterApplied(selectedBrand);

    await resultsPage.applyPriceFilter(500, 5000);
    await resultsPage.assertPriceFilterApplied(500, 5000);

    const count = await resultsPage.getProductCount();
    expect(count, 'product count should be greater than 0').toBeGreaterThan(0);

    const productPageHandle = await resultsPage.openFirstProduct();
    const productPage = new ProductDetailsPage(productPageHandle);
    await productPage.waitForLoaded();
    const title = await productPage.getTitle();
    expect(title.length).toBeGreaterThan(0);

    const shipping = await productPage.assertFreeShippingIfAvailable();
    test.info().annotations.push({
      type: 'free-shipping',
      description: shipping.available
        ? 'Free shipping is visible on selected product'
        : 'Free shipping not shown on selected product'
    });
  });
});
