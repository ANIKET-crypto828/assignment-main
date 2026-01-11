import { writable, derived } from 'svelte/store';
import { authApi } from '$lib/api/auth';
import type { User } from '$lib/types';
import { goto } from '$app/navigation';

interface AuthState {
	user: User | null;
	loading: boolean;
	error: string | null;
}

function createAuthStore() {
	const { subscribe, set, update } = writable<AuthState>({
		user: null,
		loading: true,
		error: null
	});

	return {
		subscribe,
		
		async init() {
			try {
				const response = await authApi.me();
				if (response.success && response.data) {
					update(state => ({ ...state, user: response.data.user, loading: false }));
				} else {
					update(state => ({ ...state, loading: false }));
				}
			} catch (error) {
				update(state => ({ ...state, loading: false }));
			}
		},

		async login(email: string, password: string) {
			update(state => ({ ...state, loading: true, error: null }));
			try {
				const response = await authApi.login(email, password);
				if (response.success && response.data) {
					update(state => ({ ...state, user: response.data.user, loading: false }));
					goto('/');
					return { success: true };
				}
				update(state => ({ ...state, loading: false, error: response.message || 'Login failed' }));
				return { success: false, error: response.message };
			} catch (error: any) {
				const errorMsg = error.response?.data?.message || 'Network error';
				update(state => ({ ...state, loading: false, error: errorMsg }));
				return { success: false, error: errorMsg };
			}
		},

		async register(name: string, email: string, password: string) {
			update(state => ({ ...state, loading: true, error: null }));
			try {
				const response = await authApi.register(name, email, password);
				if (response.success && response.data) {
					update(state => ({ ...state, user: response.data.user, loading: false }));
					goto('/');
					return { success: true };
				}
				update(state => ({ ...state, loading: false, error: response.message || 'Registration failed' }));
				return { success: false, error: response.message };
			} catch (error: any) {
				const errorMsg = error.response?.data?.message || 'Network error';
				update(state => ({ ...state, loading: false, error: errorMsg }));
				return { success: false, error: errorMsg };
			}
		},

		async logout() {
			try {
				await authApi.logout();
				set({ user: null, loading: false, error: null });
				goto('/login');
			} catch (error) {
				console.error('Logout error:', error);
			}
		},

		clearError() {
			update(state => ({ ...state, error: null }));
		}
	};
}

export const authStore = createAuthStore();
export const isAuthenticated = derived(authStore, $auth => !!$auth.user);