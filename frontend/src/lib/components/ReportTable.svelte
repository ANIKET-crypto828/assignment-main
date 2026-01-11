<script lang="ts">
	import type { EmailLog } from '$lib/types';
	
	export let logs: EmailLog[];
	
	function formatDate(date: string) {
		return new Date(date).toLocaleString();
	}
	
	function getStatusClass(status: string) {
		switch (status) {
			case 'Sent': return 'text-green-600 font-semibold';
			case 'Failed': return 'text-red-600 font-semibold';
			case 'Error': return 'text-yellow-600 font-semibold';
			default: return 'text-gray-600';
		}
	}
</script>

<div class="overflow-x-auto">
	<table class="min-w-full divide-y divide-gray-200">
		<thead class="bg-gray-50">
			<tr>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Email
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Status
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Name
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Company
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Subject
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Timestamp
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Message
				</th>
			</tr>
		</thead>
		<tbody class="bg-white divide-y divide-gray-200">
			{#if logs.length === 0}
				<tr>
					<td colspan="7" class="px-6 py-12 text-center text-gray-500">
						No email logs found
					</td>
				</tr>
			{:else}
				{#each logs as log}
					<tr class="hover:bg-gray-50">
						<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
							{log.email}
						</td>
						<td class="px-6 py-4 whitespace-nowrap text-sm {getStatusClass(log.status)}">
							{log.status}
						</td>
						<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
							{log.firstName || '-'}
						</td>
						<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
							{log.company || '-'}
						</td>
						<td class="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
							{log.subject || '-'}
						</td>
						<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
							{formatDate(log.timestamp)}
						</td>
						<td class="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
							{log.message || '-'}
						</td>
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>
