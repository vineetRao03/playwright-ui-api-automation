import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('SauceDemo Cart', () => {
	test('should login, add Sauce Labs Backpack to cart, go to cart, and validate cart items', async ({ page }) => {
		// Login
		const loginPage = new LoginPage(page);
		await page.goto('https://www.saucedemo.com/');
		await loginPage.login('standard_user', 'secret_sauce');

		// Inventory page
		const inventoryPage = new InventoryPage(page);
		expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();

		// Add Sauce Labs Backpack to cart
		const backpackAddButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
		await backpackAddButton.click();

		// Go to cart
		await inventoryPage.goToCart();

		// Validate cart items
		const cartItem = page.getByText('Sauce Labs Backpack');
		await expect(cartItem).toBeVisible();
	});
});