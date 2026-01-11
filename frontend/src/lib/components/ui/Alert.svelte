<script lang="ts">
	export let type: 'success' | 'error' | 'warning' | 'info' = 'info';
	export let title = '';
	export let dismissible = false;
	export let show = true;
	
	const types = {
		success: 'bg-green-50 border-green-200 text-green-800',
		error: 'bg-red-50 border-red-200 text-red-800',
		warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
		info: 'bg-blue-50 border-blue-200 text-blue-800'
	};
	
	const icons = {
		success: '✓',
		error: '✕',
		warning: '⚠',
		info: 'ℹ'
	};
</script>

{#if show}
	<div class="rounded-lg border p-4 {types[type]}" role="alert">
		<div class="flex items-start">
			<span class="text-xl mr-3">{icons[type]}</span>
			<div class="flex-1">
				{#if title}
					<h4 class="font-semibold mb-1">{title}</h4>
				{/if}
				<div>
					<slot />
				</div>
			</div>
			{#if dismissible}
				<button
					type="button"
					class="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 hover:bg-white/50"
					on:click={() => show = false}
				>
					<span class="sr-only">Dismiss</span>
					<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
						<path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
					</svg>
				</button>
			{/if}
		</div>
	</div>
{/if}
