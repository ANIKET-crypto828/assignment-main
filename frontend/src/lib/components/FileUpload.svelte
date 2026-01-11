<script lang="ts">
	import Card from './ui/Card.svelte';
	import Input from './ui/Input.svelte';
	import Button from './ui/Button.svelte';
	import { Upload, FileSpreadsheet } from 'lucide-svelte';
	
	export let excelFile: File | null = null;
	export let htmlTemplate: File | null = null;
	export let delay = 20;
	export let onExcelChange: (file: File) => void;
	
	let excelInput: HTMLInputElement;
	let htmlInput: HTMLInputElement;
	
	function handleExcelChange(e: Event) {
		const target = e.target as HTMLInputElement;
		if (target.files && target.files[0]) {
			excelFile = target.files[0];
			onExcelChange(excelFile);
		}
	}
	
	function handleHtmlChange(e: Event) {
		const target = e.target as HTMLInputElement;
		if (target.files && target.files[0]) {
			htmlTemplate = target.files[0];
		}
	}
</script>

<Card title="📄 File Uploads">
	<div class="space-y-4">
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">
				Excel File (Contacts) <span class="text-red-500">*</span>
			</label>
			<input
				type="file"
				accept=".xlsx,.xls"
				on:change={handleExcelChange}
				bind:this={excelInput}
				class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
			/>
			<p class="text-sm text-gray-600 mt-2">
				Required columns: Email. Optional: FirstName, LastName, Company, Subject
			</p>
			<a 
				href="/public/samples/sample-contacts.xlsx" 
				class="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2"
			>
				<FileSpreadsheet class="w-4 h-4" />
				Download Sample
			</a>
		</div>
		
		{#if excelFile}
			<div class="bg-green-50 border border-green-200 rounded-lg p-3">
				<p class="text-sm text-green-800">
					✅ <strong>Excel file selected:</strong> {excelFile.name}
				</p>
			</div>
		{/if}
		
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">
				HTML Template (Optional)
			</label>
			<input
				type="file"
				accept=".html"
				on:change={handleHtmlChange}
				bind:this={htmlInput}
				class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
			/>
			<p class="text-sm text-gray-600 mt-2">
				If provided, will override the editor content below
			</p>
		</div>
		
		{#if htmlTemplate}
			<div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
				<p class="text-sm text-blue-800">
					📄 HTML template loaded: {htmlTemplate.name}. Editor content is now optional.
				</p>
			</div>
		{/if}
		
		<Input
			type="number"
			label="Delay Between Emails (seconds)"
			bind:value={delay}
			min={15}
			max={30}
		/>
		<small class="text-gray-600 block -mt-2">
			Delay between each email (15-30 seconds recommended)
		</small>
	</div>
</Card>