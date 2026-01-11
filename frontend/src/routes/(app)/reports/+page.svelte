<script lang="ts">
	import { onMount } from 'svelte';
	import { reportsApi } from '$lib/api/reports';
	import type { EmailStats, EmailLog } from '$lib/types';
	
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import StatsCards from '$lib/components/StatsCards.svelte';
	import ReportTable from '$lib/components/ReportTable.svelte';
	import Alert from '$lib/components/ui/Alert.svelte';
	
	import { RefreshCw, Download, Trash2 } from 'lucide-svelte';
	
	let stats: EmailStats = { total: 0, sent: 0, failed: 0, errors: 0 };
	let logs: EmailLog[] = [];
	let loading = false;
	let errorMessage = '';
	let successMessage = '';
	
	onMount(() => {
		loadReport();
		const interval = setInterval(loadReport, 30000); // Auto-refresh every 30s
		return () => clearInterval(interval);
	});
	
	async function loadReport() {
		loading = true;
		try {
			const response = await reportsApi.getReport();
			if (response.success && response.data) {
				stats = response.data.stats;
				logs = response.data.logs;
			}
		} catch (error: any) {
			errorMessage = 'Failed to load report data';
		} finally {
			loading = false;
		}
	}
	
	async function handleExport(format: 'csv' | 'json') {
		try {
			const blob = await reportsApi.exportReport(format);
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `email-logs.${format}`;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			window.URL.revokeObjectURL(url);
			
			successMessage = `Report exported as ${format.toUpperCase()}`;
			setTimeout(() => successMessage = '', 3000);
		} catch (error) {
			errorMessage = 'Failed to export report';
		}
	}
	
	async function handleClearLogs() {
		if (!confirm('Are you sure you want to clear all email logs?')) return;
		
		try {
			const response = await reportsApi.clearLogs();
			if (response.success) {
				successMessage = 'All logs cleared successfully';
				await loadReport();
				setTimeout(() => successMessage = '', 3000);
			}
		} catch (error) {
			errorMessage = 'Failed to clear logs';
		}
	}
</script>

<svelte:head>
	<title>Reports - Bulk Email Sender</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold text-gray-900">📊 Email Reports</h1>
		
		<div class="flex gap-2">
			<Button size="sm" variant="secondary" on:click={loadReport} loading={loading}>
				<RefreshCw class="w-4 h-4 mr-1" />
				Refresh
			</Button>
			<Button size="sm" variant="secondary" on:click={() => handleExport('csv')}>
				<Download class="w-4 h-4 mr-1" />
				Export CSV
			</Button>
			<Button size="sm" variant="secondary" on:click={() => handleExport('json')}>
				<Download class="w-4 h-4 mr-1" />
				Export JSON
			</Button>
			<Button size="sm" variant="danger" on:click={handleClearLogs}>
				<Trash2 class="w-4 h-4 mr-1" />
				Clear Logs
			</Button>
		</div>
	</div>
	
	{#if successMessage}
		<Alert type="success" dismissible bind:show={successMessage}>
			{successMessage}
		</Alert>
	{/if}
	
	{#if errorMessage}
		<Alert type="error" dismissible bind:show={errorMessage}>
			{errorMessage}
		</Alert>
	{/if}
	
	<!-- Stats Cards -->
	<StatsCards {stats} />
	
	<!-- Logs Table -->
	<Card title="Email Logs">
		<ReportTable {logs} />
	</Card>
</div>
