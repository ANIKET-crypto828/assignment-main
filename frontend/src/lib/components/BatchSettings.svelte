<script lang="ts">
	import Card from './ui/Card.svelte';
	import Input from './ui/Input.svelte';
	
	export let enabled = false;
	export let batchSize = 20;
	export let batchDelay = 60;
	export let emailDelay = 45;
	export let totalContacts = 100;
	
	$: totalBatches = Math.ceil(totalContacts / batchSize);
	$: totalTimeHours = ((totalBatches * batchDelay) / 60).toFixed(1);
</script>

<Card title="⚡ Batch Processing">
	<div class="space-y-4">
		<div class="flex items-center gap-3">
			<input
				type="checkbox"
				bind:checked={enabled}
				id="batchEnabled"
				class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
			/>
			<label for="batchEnabled" class="text-sm font-medium text-gray-900">
				Enable Batch Processing
			</label>
		</div>
		<p class="text-sm text-gray-600 -mt-2">
			Recommended for large lists to avoid Gmail limits
		</p>
		
		{#if enabled}
			<div class="space-y-4 pt-4 border-t border-gray-200">
				<div class="grid grid-cols-3 gap-4">
					<Input
						type="number"
						label="Emails per Batch"
						bind:value={batchSize}
						min={5}
						max={50}
					/>
					<Input
						type="number"
						label="Batch Delay (min)"
						bind:value={batchDelay}
						min={30}
						max={180}
					/>
					<Input
						type="number"
						label="Email Delay (sec)"
						bind:value={emailDelay}
						min={30}
						max={60}
					/>
				</div>
				
				<div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
					<p class="text-sm font-medium text-blue-900 mb-1">📊 Batch Preview:</p>
					<p class="text-sm text-blue-800">
						<strong>{totalContacts} contacts</strong> → <strong>{totalBatches} batches</strong> of {batchSize} emails
						<br />
						⏱️ Total time: ~{totalTimeHours} hours ({emailDelay}s between emails, {batchDelay}min between batches)
					</p>
				</div>
				
				<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
					<p class="text-sm text-yellow-800">
						<strong>⚠️ SMTP Provider Guidelines:</strong><br />
						• Gmail: Max 20 emails recommended<br />
						• Respect provider sending limits
					</p>
				</div>
			</div>
		{/if}
	</div>
</Card>
