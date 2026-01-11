<script lang="ts">
	import { onMount } from 'svelte';
	import { configStore } from '$lib/stores/config';
	import type { SMTPConfig } from '$lib/types';
	
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ConfigForm from '$lib/components/ConfigForm.svelte';
	import Modal from '$lib/components/ui/Modal.svelte';
	import Alert from '$lib/components/ui/Alert.svelte';
	
	import { Plus, Eye, Edit, Star, Trash2, Mail, Lock, Server } from 'lucide-svelte';
	
	let showConfigForm = false;
	let showViewModal = false;
	let selectedConfig: SMTPConfig | null = null;
	let editingConfig: Partial<SMTPConfig> | null = null;
	let successMessage = '';
	let errorMessage = '';
	
	$: configs = $configStore.configs;
	
	onMount(() => {
		configStore.loadConfigs();
	});
	
	function handleAddNew() {
		editingConfig = null;
		showConfigForm = true;
	}
	
	function handleView(config: SMTPConfig) {
		selectedConfig = config;
		showViewModal = true;
	}
	
	function handleEdit(config: SMTPConfig) {
		editingConfig = config;
		showConfigForm = true;
	}
	
	async function handleSetDefault(id: string) {
		try {
			const response = await configStore.setDefault(id);
			if (response.success) {
				successMessage = 'Default configuration updated';
				setTimeout(() => successMessage = '', 3000);
			}
		} catch (error) {
			errorMessage = 'Failed to update default configuration';
		}
	}
	
	async function handleDelete(config: SMTPConfig) {
		if (!confirm(`Are you sure you want to delete "${config.name}"?`)) return;
		
		try {
			const response = await configStore.deleteConfig(config.id);
			if (response.success) {
				successMessage = 'Configuration deleted successfully';
				setTimeout(() => successMessage = '', 3000);
			}
		} catch (error) {
			errorMessage = 'Failed to delete configuration';
		}
	}
	
	function handleEditFromView() {
		if (selectedConfig) {
			showViewModal = false;
			setTimeout(() => {
				editingConfig = selectedConfig;
				showConfigForm = true;
			}, 300);
		}
	}
</script>

<svelte:head>
	<title>Configurations - Bulk Email Sender</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold text-gray-900">⚙️ SMTP Configurations</h1>
		<Button on:click={handleAddNew}>
			<Plus class="w-4 h-4 mr-2" />
			Add New Configuration
		</Button>
	</div>
	
	{#if successMessage}
		<Alert type="success" dismissible bind:show={successMessage}>
			{successMessage}
		</Alert>
	{/if}
	
	{#if errorMessage}
		<Alert type="error" dismissible bind:show={errorMessage}>
			{errorMessage}
		</Alert>
	{/if}
	
	{#if configs.length === 0}
		<Card>
			<div class="text-center py-12">
				<Mail class="w-16 h-16 mx-auto text-gray-400 mb-4" />
				<h3 class="text-lg font-semibold text-gray-900 mb-2">No SMTP Configurations</h3>
				<p class="text-gray-600 mb-6">Add your first SMTP configuration to start sending emails</p>
				<Button on:click={handleAddNew}>
					<Plus class="w-4 h-4 mr-2" />
					Add Configuration
				</Button>
			</div>
		</Card>
	{:else}
		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each configs as config}
				<div class="bg-white rounded-lg shadow-sm border-2 {config.isDefault ? 'border-green-500' : 'border-gray-200'} overflow-hidden hover:shadow-md transition-shadow">
					<div class="p-6">
						<div class="flex items-start justify-between mb-4">
							<div class="flex-1">
								<h3 class="text-lg font-semibold text-gray-900 mb-1">{config.name}</h3>
								{#if config.isDefault}
									<span class="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
										<Star class="w-3 h-3 mr-1" />
										DEFAULT
									</span>
								{/if}
							</div>
						</div>
						
						<div class="space-y-2 text-sm">
							<div class="flex items-center text-gray-600">
								<Server class="w-4 h-4 mr-2" />
								{config.host}:{config.port}
							</div>
							<div class="flex items-center text-gray-600">
								<Mail class="w-4 h-4 mr-2" />
								{config.fromEmail}
							</div>
							<div class="flex items-center text-gray-600">
								<Lock class="w-4 h-4 mr-2" />
								{config.secure ? 'TLS/SSL Enabled' : 'No TLS/SSL'}
							</div>
						</div>
					</div>
					
					<div class="border-t border-gray-200 bg-gray-50 px-6 py-3 flex gap-2">
						<button
							class="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
							on:click={() => handleView(config)}
						>
							<Eye class="w-4 h-4" />
							View
						</button>
						<button
							class="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-blue-700 hover:bg-blue-50 rounded transition-colors"
							on:click={() => handleSetDefault(config.id)}
						>
							<Star class="w-4 h-4" />
							Default
						</button>
						<button
							class="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
							on:click={() => handleEdit(config)}
						>
							<Edit class="w-4 h-4" />
							Edit
						</button>
						<button
							class="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50 rounded transition-colors"
							on:click={() => handleDelete(config)}
						>
							<Trash2 class="w-4 h-4" />
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<!-- View Modal -->
<Modal bind:open={showViewModal} title="Configuration Details" size="lg">
	{#if selectedConfig}
		<div class="grid md:grid-cols-2 gap-4">
			<div class="space-y-3">
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">Configuration Name</p>
					<p class="font-semibold text-gray-900">{selectedConfig.name}</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">SMTP Host</p>
					<p class="font-mono text-sm text-gray-900">{selectedConfig.host}</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">Port</p>
					<p class="font-mono text-sm text-gray-900">{selectedConfig.port}</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">Security</p>
					<span class="inline-block px-2 py-1 {selectedConfig.secure ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} text-xs rounded-full font-medium">
						{selectedConfig.secure ? 'TLS/SSL Enabled' : 'No Encryption'}
					</span>
				</div>
			</div>
			
			<div class="space-y-3">
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">Username</p>
					<p class="font-mono text-sm text-gray-900">{selectedConfig.user}</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">Password</p>
					<p class="font-mono text-sm text-gray-400">••••••••••••</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">From Email</p>
					<p class="font-mono text-sm text-gray-900">{selectedConfig.fromEmail}</p>
				</div>
				
				<div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
					<p class="text-xs text-gray-600 mb-1">From Name</p>
					<p class="font-mono text-sm text-gray-900">{selectedConfig.fromName || 'Not set'}</p>
				</div>
			</div>
		</div>
		
		<div class="mt-4 bg-gray-50 rounded-lg p-3 border border-gray-200">
			<p class="text-xs text-gray-600 mb-1">Created</p>
			<p class="text-sm text-gray-900">{new Date(selectedConfig.createdAt).toLocaleString()}</p>
		</div>
	{/if}
	
	<div slot="footer">
		<Button variant="secondary" on:click={() => showViewModal = false}>
			Close
		</Button>
		<Button on:click={handleEditFromView}>
			<Edit class="w-4 h-4 mr-2" />
			Edit Configuration
		</Button>
	</div>
</Modal>

<!-- Config Form Modal -->
<ConfigForm
	bind:open={showConfigForm}
	config={editingConfig}
	onSave={() => {
		configStore.loadConfigs();
		successMessage = editingConfig ? 'Configuration updated' : 'Configuration created';
		setTimeout(() => successMessage = '', 3000);
	}}
	onClose={() => {
		showConfigForm = false;
		editingConfig = null;
	}}
/>