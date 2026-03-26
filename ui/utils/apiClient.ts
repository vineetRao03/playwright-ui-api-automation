import { APIRequestContext, request } from '@playwright/test';

export class APIClient {
	private context!: APIRequestContext;
	private baseUrl: string;

	constructor(baseUrl: string) {
		this.baseUrl = baseUrl;
	}

	async getContext() {
		if (!this.context) {
			this.context = await request.newContext();
		}
		return this.context;
	}

	async get(path: string, options?: any) {
		const ctx = await this.getContext();
		return ctx.get(`${this.baseUrl}${path}`, options);
	}

	async post(path: string, data?: any, options?: any) {
		const ctx = await this.getContext();
		return ctx.post(`${this.baseUrl}${path}`, { data, ...options });
	}

	async put(path: string, data?: any, options?: any) {
		const ctx = await this.getContext();
		return ctx.put(`${this.baseUrl}${path}`, { data, ...options });
	}

	async delete(path: string, options?: any) {
		const ctx = await this.getContext();
		return ctx.delete(`${this.baseUrl}${path}`, options);
	}
}
// ...existing code from apiClient.ts...