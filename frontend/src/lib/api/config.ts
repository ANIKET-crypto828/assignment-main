import { api } from './client';
import type { ApiResponse, SMTPConfig } from '$lib/types';

export const configApi = {
	async getConfigs(): Promise<ApiResponse<{ userConfigs: SMTPConfig[] }>> {
		return api.get('/config/smtp');
	},

	async createConfig(config: Partial<SMTPConfig>): Promise<ApiResponse<{ configId: string }>> {
		return api.post('/config/smtp', config);
	},

	async updateConfig(id: string, config: Partial<SMTPConfig>): Promise<ApiResponse> {
		return api.put(`/config/smtp/${id}`, config);
	},

	async deleteConfig(id: string): Promise<ApiResponse> {
		return api.delete(`/config/smtp/${id}`);
	},

	async setDefault(id: string): Promise<ApiResponse> {
		return api.post(`/config/smtp/${id}/default`);
	},

	async testConfig(config: {
		host: string;
		port: number;
		secure: boolean;
		user: string;
		pass: string;
	}): Promise<ApiResponse> {
		return api.post('/config/smtp/test', config);
	}
};
