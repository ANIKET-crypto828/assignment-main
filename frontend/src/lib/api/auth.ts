import { api } from './client';
import type { ApiResponse, User } from '$lib/types';

export const authApi = {
	async login(email: string, password: string): Promise<ApiResponse<{ user: User }>> {
		return api.post('/auth/login', { email, password });
	},

	async register(name: string, email: string, password: string): Promise<ApiResponse<{ user: User }>> {
		return api.post('/auth/register', { name, email, password });
	},

	async logout(): Promise<ApiResponse> {
		return api.post('/auth/logout');
	},

	async me(): Promise<ApiResponse<{ user: User }>> {
		return api.get('/auth/me');
	},

	async getUserInfo(): Promise<ApiResponse<{ user: User }>> {
		return api.get('/user/info');
	}
};