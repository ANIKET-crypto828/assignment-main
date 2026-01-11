<script lang="ts">
	import type { EmailStats } from '$lib/types';
	
	export let stats: EmailStats;
</script>

<div class="grid grid-cols-1 md:grid-cols-4 gap-6">
	<div class="bg-white rounded-lg shadow-sm border-l-4 border-blue-500 p-6">
		<h3 class="text-3xl font-bold text-gray-900">{stats.total}</h3>
		<p class="text-sm text-gray-600 mt-1">Total Emails</p>
	</div>
	
	<div class="bg-white rounded-lg shadow-sm border-l-4 border-green-500 p-6">
		<h3 class="text-3xl font-bold text-green-600">{stats.sent}</h3>
		<p class="text-sm text-gray-600 mt-1">Sent Successfully</p>
	</div>
	
	<div class="bg-white rounded-lg shadow-sm border-l-4 border-red-500 p-6">
		<h3 class="text-3xl font-bold text-red-600">{stats.failed}</h3>
		<p class="text-sm text-gray-600 mt-1">Failed</p>
	</div>
	
	<div class="bg-white rounded-lg shadow-sm border-l-4 border-yellow-500 p-6">
		<h3 class="text-3xl font-bold text-yellow-600">{stats.errors}</h3>
		<p class="text-sm text-gray-600 mt-1">Errors</p>
	</div>
</div>
