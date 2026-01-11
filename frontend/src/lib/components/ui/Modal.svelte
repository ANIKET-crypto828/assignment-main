<script lang="ts">
	export let open = false;
	export let title = '';
	export let size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
	
	const sizes = {
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl'
	};
	
	function close() {
		open = false;
	}
	
	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') close();
	}
</script>

{#if open}
	<div 
		class="fixed inset-0 z-50 overflow-y-auto" 
		role="dialog" 
		aria-modal="true"
		on:keydown={handleKeydown}
	>
		<!-- Backdrop -->
		<div 
			class="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
			on:click={close}
		></div>
		
		<!-- Modal -->
		<div class="flex min-h-full items-center justify-center p-4">
			<div class="relative bg-white rounded-lg shadow-xl {sizes[size]} w-full">
				<!-- Header -->
				{#if title || $$slots.header}
					<div class="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
						<slot name="header">
							<h3 class="text-lg font-semibold text-gray-900">{title}</h3>
						</slot>
						<button
							type="button"
							class="text-gray-400 hover:text-gray-600 transition-colors"
							on:click={close}
						>
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
							</svg>
						</button>
					</div>
				{/if}
				
				<!-- Body -->
				<div class="px-6 py-4">
					<slot />
				</div>
				
				<!-- Footer -->
				{#if $$slots.footer}
					<div class="border-t border-gray-200 px-6 py-4 bg-gray-50 flex gap-2 justify-end">
						<slot name="footer" />
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}