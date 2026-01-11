import { api } from './client';
import type { ApiResponse } from '$lib/types';

export const emailApi = {
	async parseExcel(file: File): Promise<ApiResponse<{ contacts: any[]; totalCount: number }>> {
		const formData = new FormData();
		formData.append('excelFile', file);
		return api.postFormData('/parse-excel', formData);
	},

	async sendEmails(formData: FormData): Promise<ApiResponse> {
		return api.postFormData('/send', formData);
	},

	async getBatchStatus(): Promise<ApiResponse> {
		return api.get('/batch-status');
	},

	async pauseBatch(): Promise<ApiResponse> {
		return api.post('/batch-pause');
	},

	async resumeBatch(): Promise<ApiResponse> {
		return api.post('/batch-resume');
	},

	async cancelBatch(): Promise<ApiResponse> {
		return api.delete('/batch-cancel');
	},

	async getScheduledJobs(): Promise<ApiResponse> {
		return api.get('/scheduled-jobs');
	},

	async cancelScheduledJob(id: string): Promise<ApiResponse> {
		return api.delete(`/scheduled-jobs/${id}`);
	},

	async getDashboardData(): Promise<ApiResponse> {
		return api.get('/dashboard/data');
	},

	async getPollStatus(): Promise<ApiResponse> {
		return api.get('/dashboard/poll-status');
	}
};