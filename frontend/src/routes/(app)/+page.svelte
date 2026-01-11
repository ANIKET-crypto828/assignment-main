<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { configStore } from '$lib/stores/config';
	import { pollingStore } from '$lib/stores/polling';
	import { emailApi } from '$lib/api/email';
	
	import ConfigSelector from '$lib/components/ConfigSelector.svelte';
	import EmailComposer from '$lib/components/EmailComposer.svelte';
	import FileUpload from '$lib/components/FileUpload.svelte';
	import EmailRangeSelector from '$lib/components/EmailRangeSelector.svelte';
	import BatchSettings from '$lib/components/BatchSettings.svelte';
	import ScheduleSettings from '$lib/components/ScheduleSettings.svelte';
	import JobDashboard from '$lib/components/JobDashboard.svelte';
	import ConfigForm from '$lib/components/ConfigForm.svelte';
	import PreviewModal from '$lib/components/PreviewModal.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Alert from '$lib/components/ui/Alert.svelte';
	
	import { Send } from 'lucide-svelte';
	
	// Form state
	let subject = '';
	let htmlContent = '';
	let excelFile: File | null = null;
	let htmlTemplate: File | null = null;
	let delay = 20;
	let totalContacts = 0;
	let contacts: any[] = [];
	
	// Email range
	let rangeType: 'all' | 'first' | 'range' = 'all';
	let firstN = 50;
	let rangeFrom = 1;
	let rangeTo = 100;
	
	// Batch settings
	let batchEnabled = false;
	let batchSize = 20;
	let batchDelay = 60;
	let emailDelay = 45;
	
	// Schedule settings
	let scheduleEnabled = false;
	let scheduledTime = '';
	let notifyEmail = '';
	let notifyBrowser = false;
	
	// UI state
	let showConfigForm = false;
	let showPreview = false;
	let sending = false;
	let successMessage = '';
	let errorMessage = '';
	
	// Jobs state
	let batchJob: any = null;
	let scheduledJobs: any[] = [];
	
	// Components refs
	let emailComposer: any;
	let emailRangeSelector: any;
	
	$: selectedConfig = $configStore.configs.find(c => c.id === $configStore.selectedConfigId);
	
	onMount(() => {
		loadJobData();
		const interval = setInterval(loadJobData, 30000); // Refresh every 30s
		return () => clearInterval(interval);
	});
	
	async function loadJobData() {
		try {
			const [dashboardRes, scheduledRes] = await Promise.all([
				emailApi.getDashboardData(),
				emailApi.getScheduledJobs()
			]);
			
			if (dashboardRes.success && dashboardRes.data) {
				batchJob = dashboardRes.data.batch?.isRunning ? dashboardRes.data.batch.currentJob : null;
			}
			
			if (scheduledRes.success && scheduledRes.data) {
				scheduledJobs = scheduledRes.data;
			}
		} catch (error) {
			console.error('Failed to load job data:', error);
		}
	}
	
	async function handleExcelChange(file: File) {
		try {
			const response = await emailApi.parseExcel(file);
			if (response.success && response.data) {
				contacts = response.data.contacts;
				totalContacts = response.data.totalCount;
				rangeTo = totalContacts;
				successMessage = `✅ Excel file processed! Found ${totalContacts} contacts.`;
				setTimeout(() => successMessage = '', 5000);
			}
		} catch (error: any) {
			errorMessage = error.response?.data?.message || 'Failed to parse Excel file';
		}
	}
	
	function handlePreview() {
		showPreview = true;
	}
	
	async function handleSend() {
		// Validation
		if (!selectedConfig) {
			errorMessage = 'Please select an SMTP configuration';
			return;
		}
		
		if (!subject.trim()) {
			errorMessage = 'Subject is required';
			return;
		}
		
		if (!excelFile) {
			errorMessage = 'Excel file is required';
			return;
		}
		
		const content = emailComposer.getContent();
		if (!htmlTemplate && (!content || content === '<p><br></p>')) {
			errorMessage = 'Email content is required';
			return;
		}
		
		// Build form data
		const formData = new FormData();
		formData.set('configId', selectedConfig.id);
		formData.set('smtpHost', selectedConfig.host);
		formData.set('smtpPort', selectedConfig.port.toString());
		formData.set('smtpSecure', selectedConfig.secure ? 'on' : 'off');
		formData.set('smtpUser', selectedConfig.user);
		formData.set('smtpPass', selectedConfig.pass || '');
		formData.set('fromEmail', selectedConfig.fromEmail);
		formData.set('fromName', selectedConfig.fromName || '');
		formData.set('subject', subject);
		formData.set('htmlContent', content);
		formData.set('delay', delay.toString());
		
		// Email range
		const range = emailRangeSelector.getRange();
		formData.set('emailRangeStart', range.start.toString());
		formData.set('emailRangeCount', range.count.toString());
		
		// Batch settings
		if (batchEnabled) {
			formData.set('useBatch', 'on');
			formData.set('batchSize', batchSize.toString());
			formData.set('batchDelay', batchDelay.toString());
			formData.set('emailDelay', emailDelay.toString());
		}
		
		// Schedule settings
		if (scheduleEnabled) {
			const userLocalDate = new Date(scheduledTime);
			const now = new Date();
			if (userLocalDate <= now) {
				errorMessage = 'Scheduled time must be in the future';
				return;
			}
			const utcTime = userLocalDate.toISOString();
			formData.set('scheduleEmail', 'on');
			formData.set('scheduledTime', utcTime);
			if (notifyEmail) formData.set('notifyEmail', notifyEmail);
			if (notifyBrowser) formData.set('notifyBrowser', 'on');
		}
		
		// Files
		formData.set('excelFile', excelFile);
		if (htmlTemplate) {
			formData.set('htmlTemplate', htmlTemplate);
		}
		
		sending = true;
		errorMessage = '';
		
		try {
			const response = await emailApi.sendEmails(formData);
			
			if (response.success) {
				if (response.scheduledMode) {
					successMessage = `📅 Campaign scheduled for ${range.count} contacts!`;
				} else if (response.batchMode) {
					successMessage = `⚡ Batch processing started for ${range.count} contacts!`;
				} else {
					successMessage = `🚀 Sending emails to ${range.count} contacts!`;
				}
				
				// Refresh job data
				await loadJobData();
				pollingStore.triggerCheck();
				
				// Clear form after 3 seconds
				setTimeout(() => {
					successMessage = '';
				}, 5000);
			} else {
				errorMessage = response.message || 'Failed to send emails';
			}
		} catch (error: any) {
			errorMessage = error.response?.data?.message || 'Failed to send emails';
		} finally {
			sending = false;
		}
	}
	
	async function handleTestNotification() {
		if (!notifyEmail) {
			errorMessage = 'Please enter an email address to test notifications';
			return;
		}
		
		try {
			const response = await fetch(`${import.meta.env.VITE_API_URL}/test-notification`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'include',
				body: JSON.stringify({ testEmail: notifyEmail })
			});
			
			const result = await response.json();
			if (result.success) {
				successMessage = '✅ Test notification sent!';
				setTimeout(() => successMessage = '', 3000);
			}
		} catch (error) {
			errorMessage = 'Failed to send test notification';
		}
	}
	
	async function handlePauseBatch() {
		try {
			await emailApi.pauseBatch();
			await loadJobData();
		} catch (error) {
			errorMessage = 'Failed to pause batch';
		}
	}
	
	async function handleResumeBatch() {
		try {
			await emailApi.resumeBatch();
			await loadJobData();
		} catch (error) {
			errorMessage = 'Failed to resume batch';
		}
	}
	
	async function handleCancelBatch() {
		if (!confirm('Are you sure you want to cancel the current batch job?')) return;
		
		try {
			await emailApi.cancelBatch();
			batchJob = null;
		} catch (error) {
			errorMessage = 'Failed to cancel batch';
		}
	}
	
	async function handleCancelScheduled(id: string) {
		if (!confirm('Cancel this scheduled job?')) return;
		
		try {
			await emailApi.cancelScheduledJob(id);
			await loadJobData();
		} catch (error) {
			errorMessage = 'Failed to cancel scheduled job';
		}
	}
</script>

<svelte:head>
	<title>Compose Email - Bulk Email Sender</title>
	<link href="https://cdn.quilljs.com/1.3.6/quill.snow.css" rel="stylesheet">
</svelte:head>

<div class="space-y-6">
	<!-- Alerts -->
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
	
	<!-- Job Dashboard -->
	<JobDashboard
		{batchJob}
		{scheduledJobs}
		onPause={handlePauseBatch}
		onResume={handleResumeBatch}
		onCancel={handleCancelBatch}
		onCancelScheduled={handleCancelScheduled}
	/>
	
	<!-- Main Content -->
	<div class="grid lg:grid-cols-2 gap-6">
		<!-- Left Column -->
		<div class="space-y-6">
			<ConfigSelector onAddNew={() => showConfigForm = true} />
			
			<FileUpload
				bind:excelFile
				bind:htmlTemplate
				bind:delay
				onExcelChange={handleExcelChange}
			/>
			
			{#if totalContacts > 0}
				<EmailRangeSelector
					bind:this={emailRangeSelector}
					{totalContacts}
					bind:rangeType
					bind:firstN
					bind:rangeFrom
					bind:rangeTo
				/>
			{/if}
		</div>
		
		<!-- Right Column -->
		<div class="space-y-6">
			<BatchSettings
				bind:enabled={batchEnabled}
				bind:batchSize
				bind:batchDelay
				bind:emailDelay
				totalContacts={emailRangeSelector?.getRange().count || totalContacts}
			/>
			
			<ScheduleSettings
				bind:enabled={scheduleEnabled}
				bind:scheduledTime
				bind:notifyEmail
				bind:notifyBrowser
				onTestNotification={handleTestNotification}
			/>
		</div>
	</div>
	
	<!-- Email Composer -->
	<EmailComposer
		bind:this={emailComposer}
		bind:subject
		bind:htmlContent
		onPreview={handlePreview}
	>
		<div slot="actions">
			<Button 
				variant="primary" 
				loading={sending}
				on:click={handleSend}
			>
				<Send class="w-4 h-4 mr-2" />
				{scheduleEnabled ? '📅 Schedule Campaign' : '🚀 Send Emails'}
			</Button>
		</div>
	</EmailComposer>
</div>

<!-- Modals -->
<ConfigForm
	bind:open={showConfigForm}
	onSave={() => configStore.loadConfigs()}
	onClose={() => showConfigForm = false}
/>

<PreviewModal
	bind:open={showPreview}
	{subject}
	content={htmlContent}
	sampleData={contacts[0] || { FirstName: 'John', LastName: 'Doe', Company: 'Example Corp', Email: 'john@example.com' }}
/>