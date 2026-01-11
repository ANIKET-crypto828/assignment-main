<script lang="ts">
	export let type: 'text' | 'email' | 'password' | 'number' | 'file' = 'text';
	export let label = '';
	export let placeholder = '';
	export let value: string | number = '';
	export let error = '';
	export let required = false;
	export let disabled = false;
	export let accept = '';
	export let min: number | undefined = undefined;
	export let max: number | undefined = undefined;

	let inputElement: HTMLInputElement;
	
	export function focus() {
		inputElement?.focus();
	}
</script>

<div class="w-full">
	{#if label}
		<label class="block text-sm font-medium text-gray-700 mb-1">
			{label}
			{#if required}
				<span class="text-red-500">*</span>
			{/if}
		</label>
	{/if}
	
	<input
		bind:this={inputElement}
		{type}
		{placeholder}
		{required}
		{disabled}
		{accept}
		{min}
		{max}
		bind:value
		class="w-full px-4 py-2 border rounded-lg transition-colors
			{error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
			focus:ring-2 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
		on:input
		on:change
		on:blur
	/>
	
	{#if error}
		<p class="mt-1 text-sm text-red-600">{error}</p>
	{/if}
</div>