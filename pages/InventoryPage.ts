import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
  }

  async addItemToCart(itemName: string) {
    const dataTestName = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${dataTestName}"]`).click();
  }

  async removeItemFromCart(itemName: string) {
    const dataTestName = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="remove-${dataTestName}"]`).click();
  }

  async getCartCount() {
    return await this.cartBadge.innerText();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortItems(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }
}
