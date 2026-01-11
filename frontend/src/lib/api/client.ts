import axios, { type AxiosInstance } from 'axios';
import { goto } from '$app/navigation';
import { browser } from '$app/environment';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class ApiClient {
	private client: AxiosInstance;

	constructor() {
		this.client = axios.create({
			baseURL: API_URL,
			withCredentials: true,
			headers: {
				'Content-Type': 'application/json'
			}
		});

		// Response interceptor for error handling
		this.client.interceptors.response.use(
			(response) => response,
			(error) => {
				if (error.response?.status === 401 && browser) {
					goto('/login');
				}
				return Promise.reject(error);
			}
		);
	}

	async get<T>(url: string): Promise<T> {
		const response = await this.client.get(url);
		return response.data;
	}

	async post<T>(url: string, data?: any): Promise<T> {
		const response = await this.client.post(url, data);
		return response.data;
	}

	async put<T>(url: string, data?: any): Promise<T> {
		const response = await this.client.put(url, data);
		return response.data;
	}

	async delete<T>(url: string): Promise<T> {
		const response = await this.client.delete(url);
		return response.data;
	}

	async postFormData<T>(url: string, formData: FormData): Promise<T> {
		const response = await this.client.post(url, formData, {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		});
		return response.data;
	}
}

export const api = new ApiClient();