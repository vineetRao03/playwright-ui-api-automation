import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('SauceDemo Inventory', () => {
	test('should login and display inventory items', async ({ page }) => {
		const loginPage = new LoginPage(page);
		await page.goto('https://www.saucedemo.com/');
		await loginPage.login('standard_user', 'secret_sauce');

		const inventoryPage = new InventoryPage(page);
		expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();

		// Validate inventory items
		const inventoryItems = await page.locator('.inventory_item').all();
		expect(inventoryItems.length).toBeGreaterThan(0);
	});
});