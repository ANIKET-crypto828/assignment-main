import { api } from './client';
import type { ApiResponse, EmailLog, EmailStats } from '$lib/types';

export const reportsApi = {
	async getReport(): Promise<ApiResponse<{ stats: EmailStats; logs: EmailLog[] }>> {
		return api.get('/report');
	},

	async exportReport(format: 'csv' | 'json'): Promise<Blob> {
		const response = await fetch(`${import.meta.env.VITE_API_URL}/report/export/${format}`, {
			credentials: 'include'
		});
		return response.blob();
	},

	async clearLogs(): Promise<ApiResponse> {
		return api.delete('/report/clear');
	}
};