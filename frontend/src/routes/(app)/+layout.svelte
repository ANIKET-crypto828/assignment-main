<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { authStore } from '$lib/stores/auth';
	import { configStore } from '$lib/stores/config';
	import { pollingStore } from '$lib/stores/polling';
	import Button from '$lib/components/ui/Button.svelte';
	import { Mail, FileText, Settings, LogOut } from 'lucide-svelte';
	
	onMount(async () => {
		await authStore.init();
		
		if (!$authStore.user) {
			goto('/login');
			return;
		}
		
		// Load configs and start polling
		await configStore.loadConfigs();
		pollingStore.checkSystemState();
	});
	
	async function handleLogout() {
		await authStore.logout();
	}
</script>

<div class="min-h-screen bg-gray-50">
	<!-- Navbar -->
	<nav class="bg-blue-600 text-white shadow-lg">
		<div class="container mx-auto px-4">
			<div class="flex items-center justify-between h-16">
				<div class="flex items-center space-x-8">
					<h1 class="text-xl font-bold">📧 Bulk Email Sender</h1>
					
					<div class="hidden md:flex space-x-2">
						<a href="/" class="px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
							<Mail class="w-4 h-4" />
							Compose
						</a>
						<a href="/reports" class="px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
							<FileText class="w-4 h-4" />
							Reports
						</a>
						<a href="/configs" class="px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
							<Settings class="w-4 h-4" />
							Configs
						</a>
					</div>
				</div>
				
				<div class="flex items-center gap-4">
					<div class="hidden md:block text-right">
						<p class="text-sm font-medium">{$authStore.user?.name}</p>
						<p class="text-xs opacity-90">{$authStore.user?.email}</p>
					</div>
					<Button size="sm" variant="secondary" on:click={handleLogout}>
						<LogOut class="w-4 h-4" />
					</Button>
				</div>
			</div>
		</div>
	</nav>
	
	<!-- Main Content -->
	<main class="container mx-auto px-4 py-8">
		<slot />
	</main>
</div>