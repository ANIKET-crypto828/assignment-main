<script lang="ts">
	import Modal from './ui/Modal.svelte';
	
	export let open = false;
	export let subject = '';
	export let content = '';
	export let sampleData: any = {};
	
	$: previewSubject = replaceVariables(subject, sampleData);
	$: previewContent = replaceVariables(content, sampleData);
	
	function replaceVariables(text: string, data: any): string {
		let result = text;
		Object.keys(data).forEach(key => {
			const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
			result = result.replace(regex, data[key] || '');
		});
		return result;
	}
</script>

<Modal bind:open size="lg" title="Email Preview">
	<div class="space-y-4">
		{#if Object.keys(sampleData).length > 0}
			<div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
				<p class="text-sm text-blue-800">
					📄 Preview using data from: <strong>{sampleData.Email}</strong>
				</p>
			</div>
		{:else}
			<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
				<p class="text-sm text-yellow-800">
					⚠️ Preview using sample data. Upload an Excel file to see real data preview.
				</p>
			</div>
		{/if}
		
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">Subject:</label>
			<p class="text-lg font-semibold text-gray-900">{previewSubject}</p>
		</div>
		
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">Content:</label>
			<div class="prose max-w-none border border-gray-200 rounded-lg p-4 bg-white">
				{@html previewContent}
			</div>
		</div>
	</div>
</Modal>