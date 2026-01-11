<script lang="ts">
	import Card from './ui/Card.svelte';
	import Input from './ui/Input.svelte';
	
	export let totalContacts = 0;
	export let rangeType: 'all' | 'first' | 'range' = 'all';
	export let firstN = 50;
	export let rangeFrom = 1;
	export let rangeTo = 100;
	
	$: emailCount = calculateEmailCount();
	$: previewText = generatePreviewText();
	
	function calculateEmailCount(): number {
		if (rangeType === 'all') return totalContacts;
		if (rangeType === 'first') return Math.min(firstN, totalContacts);
		
		const validFrom = Math.max(1, Math.min(rangeFrom, totalContacts));
		const validTo = Math.max(validFrom, Math.min(rangeTo, totalContacts));
		return validTo - validFrom + 1;
	}
	
	function generatePreviewText(): string {
		if (rangeType === 'all') {
			return `Will send to all ${totalContacts} contacts`;
		}
		if (rangeType === 'first') {
			return `Will send to the first ${emailCount} contacts (out of ${totalContacts} total)`;
		}
		
		const validFrom = Math.max(1, Math.min(rangeFrom, totalContacts));
		const validTo = Math.max(validFrom, Math.min(rangeTo, totalContacts));
		return `Will send to contacts ${validFrom} to ${validTo} (${emailCount} emails out of ${totalContacts} total)`;
	}
	
	export function getRange() {
		if (rangeType === 'all') {
			return { start: 0, count: totalContacts };
		}
		if (rangeType === 'first') {
			return { start: 0, count: Math.min(firstN, totalContacts) };
		}
		
		const validFrom = Math.max(1, Math.min(rangeFrom, totalContacts));
		const validTo = Math.max(validFrom, Math.min(rangeTo, totalContacts));
		return { start: validFrom - 1, count: validTo - validFrom + 1 };
	}
</script>

<Card title="📊 Email Range Selection">
	<div class="space-y-4">
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">
				Send Range
			</label>
			<select 
				bind:value={rangeType}
				class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
			>
				<option value="all">Send to All Contacts</option>
				<option value="first">Send to First N Contacts</option>
				<option value="range">Send to Specific Range</option>
			</select>
		</div>
		
		{#if rangeType === 'first'}
			<Input
				type="number"
				label="Number of Emails"
				placeholder="e.g., 50"
				bind:value={firstN}
				min={1}
				max={totalContacts}
			/>
			<small class="text-gray-600 block -mt-2">Send to first N contacts</small>
		{/if}
		
		{#if rangeType === 'range'}
			<div class="grid grid-cols-2 gap-4">
				<Input
					type="number"
					label="From"
					placeholder="1"
					bind:value={rangeFrom}
					min={1}
					max={totalContacts}
				/>
				<Input
					type="number"
					label="To"
					placeholder={totalContacts.toString()}
					bind:value={rangeTo}
					min={1}
					max={totalContacts}
				/>
			</div>
			<small class="text-gray-600 block -mt-2">Send to contacts from row X to row Y</small>
		{/if}
		
		<div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
			<p class="text-sm font-medium text-blue-900">
				📧 Email Preview: <span class="font-bold">{previewText}</span>
			</p>
		</div>
	</div>
</Card>
