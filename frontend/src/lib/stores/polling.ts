import { writable } from 'svelte/store';
import { emailApi } from '$lib/api/email';

interface PollingState {
	isActive: boolean;
	interval: number;
	hasActiveBatch: boolean;
	hasScheduledJobs: boolean;
}

function createPollingStore() {
	const { subscribe, update } = writable<PollingState>({
		isActive: false,
		interval: 30000,
		hasActiveBatch: false,
		hasScheduledJobs: false
	});

	let timerId: ReturnType<typeof setInterval> | null = null;

	return {
		subscribe,

		async checkSystemState() {
			try {
				const response = await emailApi.getPollStatus();
				if (response.success && response.data) {
					const { pollNeeded, pollInterval, hasActiveBatch, hasScheduledJobs } = response.data;
					
					update(state => ({
						...state,
						hasActiveBatch,
						hasScheduledJobs,
						interval: pollInterval
					}));

					if (pollNeeded) {
						this.startPolling(pollInterval);
					} else {
						this.stopPolling();
					}
				}
			} catch (error) {
				console.error('Failed to check system state:', error);
			}
		},

		startPolling(interval: number) {
			if (timerId) {
				clearInterval(timerId);
			}

			update(state => ({ ...state, isActive: true, interval }));
			
			timerId = setInterval(async () => {
				await this.checkSystemState();
			}, interval);
		},

		stopPolling() {
			if (timerId) {
				clearInterval(timerId);
				timerId = null;
			}
			update(state => ({ ...state, isActive: false }));
		},

		async triggerCheck() {
			await this.checkSystemState();
		}
	};
}

export const pollingStore = createPollingStore();
