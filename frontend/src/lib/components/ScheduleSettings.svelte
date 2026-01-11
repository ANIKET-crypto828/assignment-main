<script lang="ts">
	import { onMount } from 'svelte';
	import Card from './ui/Card.svelte';
	import Input from './ui/Input.svelte';
	import Button from './ui/Button.svelte';
	import { Bell } from 'lucide-svelte';
	
	export let enabled = false;
	export let scheduledTime = '';
	export let notifyEmail = '';
	export let notifyBrowser = false;
	export let onTestNotification: () => void;
	
	let timezone = '';
	
	onMount(() => {
		timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		
		// Set minimum datetime to now
		const now = new Date();
		const localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
		const minDateTime = localNow.toISOString().slice(0, 16);
		
		// Set default to 1 hour from now
		const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
		const localOneHour = new Date(oneHourLater.getTime() - oneHourLater.getTimezoneOffset() * 60000);
		scheduledTime = localOneHour.toISOString().slice(0, 16);
		
		// Request notification permission
		if ('Notification' in window && Notification.permission === 'default') {
			Notification.requestPermission();
		}
	});
</script>

<Card title="⏰ Schedule Email Sending">
	<div class="space-y-4">
		<div class="flex items-center gap-3">
			<input
				type="checkbox"
				bind:checked={enabled}
				id="scheduleEnabled"
				class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
			/>
			<label for="scheduleEnabled" class="text-sm font-medium text-gray-900">
				Schedule for later sending
			</label>
		</div>
		<p class="text-sm text-gray-600 -mt-2">
			Send emails at a specific date/time automatically
		</p>
		
		{#if enabled}
			<div class="space-y-4 pt-4 border-t border-gray-200">
				<div class="grid md:grid-cols-2 gap-4">
					<div>
						<Input
							type="datetime-local"
							label="Schedule Date & Time"
							bind:value={scheduledTime}
						/>
						<small class="text-gray-600 block mt-1">
							Your timezone: {timezone}
						</small>
					</div>
					
					<div class="space-y-3">
						<Input
							type="email"
							label="Notification Email"
							placeholder="Email for completion notification"
							bind:value={notifyEmail}
						/>
						
						<div class="flex items-center gap-3">
							<input
								type="checkbox"
								bind:checked={notifyBrowser}
								id="notifyBrowser"
								class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
							/>
							<label for="notifyBrowser" class="text-sm text-gray-700">
								Browser notification
							</label>
						</div>
						
						<Button size="sm" variant="secondary" on:click={onTestNotification}>
							<Bell class="w-4 h-4 mr-2" />
							Test Notification
						</Button>
					</div>
				</div>
			</div>
		{/if}
	</div>
</Card>
