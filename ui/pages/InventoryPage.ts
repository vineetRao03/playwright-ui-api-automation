import { Page } from '@playwright/test';

export class InventoryPage {
	private page: Page;

	constructor(page: Page) {
		this.page = page;
	}

	async isInventoryPageLoaded(): Promise<boolean> {
		return this.page.locator('.inventory_list').isVisible();
	}

	async goToCart() {
		await this.page.click('.shopping_cart_link');
	}
}