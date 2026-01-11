import { browser } from '$app/environment';
import { redirect } from '@sveltejs/kit';

export const ssr = false;

export async function load({ url }) {
	if (!browser) return {};
	
	const isLoginPage = url.pathname === '/login';
	
	try {
		const response = await fetch('http://localhost:3000/auth/me', {
			credentials: 'include'
		});
		
		const result = await response.json();
		
		if (!result.success && !isLoginPage) {
			throw redirect(307, '/login');
		}
		
		if (result.success && isLoginPage) {
			throw redirect(307, '/');
		}
		
		return {
			user: result.user || null
		};
	} catch (error) {
		if (error instanceof Response) throw error;
		
		if (!isLoginPage) {
			throw redirect(307, '/login');
		}
		return { user: null };
	}
}