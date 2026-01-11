<script lang="ts">
	export let title = '';
	export let subtitle = '';
</script>

<div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
	{#if title || $$slots.header}
		<div class="border-b border-gray-200 px-6 py-4 bg-gray-50">
			<slot name="header">
				{#if title}
					<h3 class="text-lg font-semibold text-gray-900">{title}</h3>
				{/if}
				{#if subtitle}
					<p class="text-sm text-gray-600 mt-1">{subtitle}</p>
				{/if}
			</slot>
		</div>
	{/if}
	
	<div class="p-6">
		<slot />
	</div>
	
	{#if $$slots.footer}
		<div class="border-t border-gray-200 px-6 py-4 bg-gray-50">
			<slot name="footer" />
		</div>
	{/if}
</div>
