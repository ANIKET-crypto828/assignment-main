<script lang="ts">
	import Card from './ui/Card.svelte';
	import Button from './ui/Button.svelte';
	import { Pause, Play, X } from 'lucide-svelte';
	import type { EmailJob } from '$lib/types';
	
	export let batchJob: EmailJob | null = null;
	export let scheduledJobs: any[] = [];
	export let onPause: () => void;
	export let onResume: () => void;
	export let onCancel: () => void;
	export let onCancelScheduled: (id: string) => void;
	
	function formatTime(date: string) {
		return new Date(date).toLocaleString();
	}
	
	function getProgressPercent(job: EmailJob) {
		return ((job.emailsSent + job.emailsFailed) / job.totalContacts * 100).toFixed(1);
	}
</script>

{#if batchJob || scheduledJobs.length > 0}
	<Card title="📊 Active Jobs Dashboard">
		<div class="space-y-6">
			<!-- Active Batch Job -->
			{#if batchJob}
				<div>
					<h4 class="font-semibold text-gray-900 mb-3">⚡ Active Batch Job</h4>
					<div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
						<div class="grid md:grid-cols-2 gap-4 mb-4">
							<div>
								<p class="text-sm text-gray-600">Status</p>
								<p class="font-semibold text-blue-900">
									{batchJob.status === 'Paused' ? '⏸️ Paused' : '▶️ Running'}
								</p>
							</div>
							<div>
								<p class="text-sm text-gray-600">Progress</p>
								<p class="font-semibold text-blue-900">
									{batchJob.emailsSent + batchJob.emailsFailed} / {batchJob.totalContacts}
								</p>
							</div>
							<div>
								<p class="text-sm text-gray-600">Batch</p>
								<p class="font-semibold text-blue-900">
									{batchJob.currentBatch} / {batchJob.totalBatches}
								</p>
							</div>
							<div>
								<p class="text-sm text-gray-600">Results</p>
								<p class="font-semibold">
									<span class="text-green-600">✓ {batchJob.emailsSent}</span> / 
									<span class="text-red-600">✕ {batchJob.emailsFailed}</span>
								</p>
							</div>
						</div>
						
						<!-- Progress Bar -->
						<div class="mb-4">
							<div class="h-6 bg-white rounded-full overflow-hidden border border-blue-300">
								<div 
									class="h-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold transition-all duration-300"
									style="width: {getProgressPercent(batchJob)}%"
								>
									{getProgressPercent(batchJob)}%
								</div>
							</div>
						</div>
						
						<!-- Controls -->
						<div class="flex gap-2">
							{#if batchJob.status === 'running'}
								<Button size="sm" variant="warning" on:click={onPause}>
									<Pause class="w-4 h-4 mr-1" />
									Pause
								</Button>
							{:else}
								<Button size="sm" variant="success" on:click={onResume}>
									<Play class="w-4 h-4 mr-1" />
									Resume
								</Button>
							{/if}
							<Button size="sm" variant="danger" on:click={onCancel}>
								<X class="w-4 h-4 mr-1" />
								Cancel
							</Button>
						</div>
					</div>
				</div>
			{/if}
			
			<!-- Scheduled Jobs -->
			{#if scheduledJobs.length > 0}
				<div>
					<h4 class="font-semibold text-gray-900 mb-3">📅 Scheduled Jobs</h4>
					<div class="space-y-2">
						{#each scheduledJobs as job}
							<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start justify-between">
								<div>
									<p class="font-semibold text-gray-900">{job.subject || 'Bulk Email'}</p>
									<p class="text-sm text-gray-600 mt-1">
										📊 {job.contact_count} contacts • 
										{job.use_batch ? 'Batch mode' : 'Normal mode'}
									</p>
									<p class="text-sm text-blue-600 mt-1">
										📅 {formatTime(job.scheduled_time)}
									</p>
									{#if job.notify_email}
										<p class="text-xs text-gray-500 mt-1">
											📧 Notify: {job.notify_email}
										</p>
									{/if}
								</div>
								<Button 
									size="sm" 
									variant="danger" 
									disabled={job.status === 'running'}
									on:click={() => onCancelScheduled(job.id)}
								>
									<X class="w-4 h-4" />
								</Button>
							</div>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</Card>
{/if}
