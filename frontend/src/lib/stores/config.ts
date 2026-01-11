import { writable } from 'svelte/store';
import { configApi } from '$lib/api/config';
import type { SMTPConfig } from '$lib/types';

interface ConfigState {
	configs: SMTPConfig[];
	selectedConfigId: string | null;
	loading: boolean;
}

function createConfigStore() {
	const { subscribe, update, set } = writable<ConfigState>({
		configs: [],
		selectedConfigId: null,
		loading: false
	});

	return {
		subscribe,

		async loadConfigs() {
			update(state => ({ ...state, loading: true }));
			try {
				const response = await configApi.getConfigs();
				if (response.success && response.data) {
					const configs = response.data.userConfigs;
					const defaultConfig = configs.find(c => c.isDefault);
					update(state => ({
						...state,
						configs,
						selectedConfigId: defaultConfig?.id || null,
						loading: false
					}));
				}
			} catch (error) {
				console.error('Failed to load configs:', error);
				update(state => ({ ...state, loading: false }));
			}
		},

		selectConfig(id: string) {
			update(state => ({ ...state, selectedConfigId: id }));
		},

		async createConfig(config: Partial<SMTPConfig>) {
			const response = await configApi.createConfig(config);
			if (response.success) {
				await this.loadConfigs();
			}
			return response;
		},

		async updateConfig(id: string, config: Partial<SMTPConfig>) {
			const response = await configApi.updateConfig(id, config);
			if (response.success) {
				await this.loadConfigs();
			}
			return response;
		},

		async deleteConfig(id: string) {
			const response = await configApi.deleteConfig(id);
			if (response.success) {
				await this.loadConfigs();
			}
			return response;
		},

		async setDefault(id: string) {
			const response = await configApi.setDefault(id);
			if (response.success) {
				await this.loadConfigs();
			}
			return response;
		}
	};
}

export const configStore = createConfigStore();