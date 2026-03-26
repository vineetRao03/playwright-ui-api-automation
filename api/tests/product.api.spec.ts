import { test, expect } from '@playwright/test';
import { APIClient } from '../utils/apiClient';
import { validateSchema } from '../utils/schemaValidator';
import productSchema from '../test-data/productSchema.json';

test.describe('Products API', () => {
	let apiClient: APIClient;

	test.beforeAll(async () => {
		apiClient = new APIClient('https://fakestoreapi.com');
	});

	test('should get all products and validate schema', async () => {
		const response = await apiClient.get('/products');
		expect(response.status()).toBe(200);
		const products = await response.json();
		expect(Array.isArray(products)).toBeTruthy();
		for (const product of products) {
			const valid = validateSchema(product, productSchema);
			expect(valid).toBe(true);
		}
	});

	   test('should return empty response for invalid product', async () => {
		   const response = await apiClient.get('/products/99999');
		   expect(response.status()).toBe(200);
		   const body = await response.text();
		   expect(body.trim()).toBe("");
	   });
});