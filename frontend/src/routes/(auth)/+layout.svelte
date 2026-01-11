<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { authStore } from '$lib/stores/auth';
	
	onMount(() => {
		// If already authenticated, redirect to dashboard
		if ($authStore.user) {
			goto('/');
		}
	});
</script>

<div class="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
	<slot />
</div>