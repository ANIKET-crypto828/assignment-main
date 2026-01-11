<script lang="ts">
	import { configStore } from '$lib/stores/config';
	import Card from './ui/Card.svelte';
	import Button from './ui/Button.svelte';
	import { CheckCircle, Settings } from 'lucide-svelte';
	
	export let onAddNew: () => void;
	
	$: configs = $configStore.configs;
	$: selectedId = $configStore.selectedConfigId;
	
	function selectConfig(id: string) {
		configStore.selectConfig(id);
	}
</script>

<Card title="SMTP Configuration">
	<div slot="header" class="flex items-center justify-between">
		<div>
			<h3 class="text-lg font-semibold">SMTP Configuration</h3>
			<p class="text-sm text-gray-600 mt-1">Select a configuration for sending emails</p>
		</div>
		<Button size="sm" on:click={onAddNew}>
			<Settings class="w-4 h-4 mr-1" />
			Add New
		</Button>
	</div>
	
	<div class="space-y-2">
		{#if configs.length === 0}
			<div class="text-center py-8 text-gray-500">
				<Settings class="w-12 h-12 mx-auto mb-3 opacity-50" />
				<p>No SMTP configurations found</p>
				<p class="text-sm mt-1">Add your first configuration to start sending emails</p>
			</div>
		{:else}
			{#each configs as config}
				<button
					class="w-full text-left p-4 border-2 rounded-lg transition-all hover:border-blue-400
						{selectedId === config.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}"
					on:click={() => selectConfig(config.id)}
				>
					<div class="flex items-start justify-between">
						<div class="flex-1">
							<div class="flex items-center gap-2">
								<h4 class="font-semibold text-gray-900">{config.name}</h4>
								{#if config.isDefault}
									<span class="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
										DEFAULT
									</span>
								{/if}
							</div>
							<p class="text-sm text-gray-600 mt-1">
								{config.host}:{config.port} • {config.fromEmail}
							</p>
						</div>
						{#if selectedId === config.id}
							<CheckCircle class="w-6 h-6 text-blue-500" />
						{/if}
					</div>
				</button>
			{/each}
		{/if}
	</div>
</Card>
