<script lang="ts">
	import Input from './ui/Input.svelte';
	import Button from './ui/Button.svelte';
	import Modal from './ui/Modal.svelte';
	import Alert from './ui/Alert.svelte';
	import { configApi } from '$lib/api/config';
	import type { SMTPConfig } from '$lib/types';
	
	export let open = false;
	export let config: Partial<SMTPConfig> | null = null;
	export let onSave: () => void;
	export let onClose: () => void;
	
	let loading = false;
	let testing = false;
	let error = '';
	let testResult = '';
	
	// Form fields
	let name = '';
	let host = '';
	let port = 587;
	let secure = false;
	let user = '';
	let pass = '';
	let fromEmail = '';
	let fromName = '';
	let isDefault = false;
	
	$: if (config) {
		name = config.name || '';
		host = config.host || '';
		port = config.port || 587;
		secure = config.secure || false;
		user = config.user || '';
		pass = '';
		fromEmail = config.fromEmail || '';
		fromName = config.fromName || '';
		isDefault = config.isDefault || false;
	}
	
	async function handleTest() {
		if (!pass && !config) {
			error = 'Password is required for testing';
			return;
		}
		
		testing = true;
		error = '';
		testResult = '';
		
		try {
			const response = await configApi.testConfig({
				host,
				port,
				secure,
				user,
				pass
			});
			
			if (response.success) {
				testResult = '✅ Connection test successful!';
			} else {
				error = response.message || 'Connection test failed';
			}
		} catch (err: any) {
			error = err.response?.data?.message || 'Connection test failed';
		} finally {
			testing = false;
		}
	}
	
	async function handleSubmit() {
		error = '';
		loading = true;
		
		try {
			const configData: Partial<SMTPConfig> = {
				name,
				host,
				port,
				secure,
				user,
				fromEmail,
				fromName,
				isDefault
			};
			
			if (pass) {
				configData.pass = pass;
			}
			
			let response;
			if (config?.id) {
				response = await configApi.updateConfig(config.id, configData);
			} else {
				response = await configApi.createConfig(configData);
			}
			
			if (response.success) {
				onSave();
				handleClose();
			} else {
				error = response.message || 'Failed to save configuration';
			}
		} catch (err: any) {
			error = err.response?.data?.message || 'Failed to save configuration';
		} finally {
			loading = false;
		}
	}
	
	function handleClose() {
		// Reset form
		name = '';
		host = '';
		port = 587;
		secure = false;
		user = '';
		pass = '';
		fromEmail = '';
		fromName = '';
		isDefault = false;
		error = '';
		testResult = '';
		onClose();
	}
</script>

<Modal bind:open size="lg" title={config ? 'Edit Configuration' : 'New Configuration'}>
	<form on:submit|preventDefault={handleSubmit} class="space-y-4">
		{#if error}
			<Alert type="error" dismissible bind:show={error}>
				{error}
			</Alert>
		{/if}
		
		{#if testResult}
			<Alert type="success" dismissible>
				{testResult}
			</Alert>
		{/if}
		
		<Input
			label="Configuration Name"
			placeholder="e.g., My Gmail, Work Email"
			bind:value={name}
			required
		/>
		
		<div class="grid grid-cols-3 gap-4">
			<div class="col-span-2">
				<Input
					label="SMTP Host"
					placeholder="smtp.gmail.com"
					bind:value={host}
					required
				/>
			</div>
			<Input
				type="number"
				label="Port"
				bind:value={port}
				required
			/>
		</div>
		
		<div class="flex items-center gap-3">
			<input
				type="checkbox"
				bind:checked={secure}
				id="secure"
				class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
			/>
			<label for="secure" class="text-sm text-gray-700">
				Use TLS/SSL
			</label>
		</div>
		
		<Input
			label="Username"
			bind:value={user}
			required
		/>
		
		<Input
			type="password"
			label={config ? 'Password (leave blank to keep current)' : 'Password'}
			bind:value={pass}
			required={!config}
		/>
		
		<Input
			type="email"
			label="From Email"
			bind:value={fromEmail}
			required
		/>
		
		<Input
			label="From Name"
			placeholder="Your Name"
			bind:value={fromName}
		/>
		
		<div class="flex items-center gap-3">
			<input
				type="checkbox"
				bind:checked={isDefault}
				id="isDefault"
				class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
			/>
			<label for="isDefault" class="text-sm text-gray-700">
				Set as default configuration
			</label>
		</div>
	</form>
	
	<div slot="footer">
		<Button variant="secondary" on:click={handleClose}>
			Cancel
		</Button>
		<Button variant="secondary" on:click={handleTest} loading={testing}>
			Test Connection
		</Button>
		<Button on:click={handleSubmit} loading={loading}>
			{config ? 'Save Changes' : 'Create Configuration'}
		</Button>
	</div>
</Modal>
