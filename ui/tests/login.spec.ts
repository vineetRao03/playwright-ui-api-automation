import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('SauceDemo Login', () => {
	test('should login with valid credentials', async ({ page }) => {
		const loginPage = new LoginPage(page);
		await page.goto('https://www.saucedemo.com/');
		await loginPage.login('standard_user', 'secret_sauce');

		const inventoryPage = new InventoryPage(page);
		expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
	});

	test('should show error with invalid credentials', async ({ page }) => {
		const loginPage = new LoginPage(page);
		await page.goto('https://www.saucedemo.com/');
		await loginPage.login('invalid_user', 'invalid_pass');

		const error = page.locator('[data-test="error"]');
		await expect(error).toBeVisible();
	});
});