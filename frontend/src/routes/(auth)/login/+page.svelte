<script lang="ts">
	import { authStore } from '$lib/stores/auth';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Alert from '$lib/components/ui/Alert.svelte';
	
	let mode: 'login' | 'register' = 'login';
	let name = '';
	let email = '';
	let password = '';
	let loading = false;
	let error = '';
	
	async function handleSubmit() {
		error = '';
		loading = true;
		
		try {
			let result;
			if (mode === 'login') {
				result = await authStore.login(email, password);
			} else {
				result = await authStore.register(name, email, password);
			}
			
			if (!result.success) {
				error = result.error || 'An error occurred';
			}
		} finally {
			loading = false;
		}
	}
	
	function switchMode() {
		mode = mode === 'login' ? 'register' : 'login';
		error = '';
	}
</script>

<div class="w-full max-w-md">
	<div class="bg-white rounded-2xl shadow-2xl p-8">
		<!-- Header -->
		<div class="text-center mb-8">
			<h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
				Email Sender
			</h1>
			<p class="text-gray-600 mt-2">Secure bulk email management</p>
		</div>
		
		<!-- Tab Navigation -->
		<div class="flex gap-2 mb-6">
			<button
				class="flex-1 py-2 rounded-lg font-semibold transition-all
					{mode === 'login' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'bg-gray-100 text-gray-600'}"
				on:click={() => mode = 'login'}
			>
				Sign In
			</button>
			<button
				class="flex-1 py-2 rounded-lg font-semibold transition-all
					{mode === 'register' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'bg-gray-100 text-gray-600'}"
				on:click={() => mode = 'register'}
			>
				Sign Up
			</button>
		</div>
		
		<!-- Error Alert -->
		{#if error}
			<div class="mb-4">
				<Alert type="error" dismissible bind:show={error}>
					{error}
				</Alert>
			</div>
		{/if}
		
		<!-- Form -->
		<form on:submit|preventDefault={handleSubmit} class="space-y-4">
			{#if mode === 'register'}
				<Input
					label="Full Name"
					placeholder="John Doe"
					bind:value={name}
					required
				/>
			{/if}
			
			<Input
				type="email"
				label="Email Address"
				placeholder="you@example.com"
				bind:value={email}
				required
			/>
			
			<Input
				type="password"
				label="Password"
				placeholder="••••••••"
				bind:value={password}
				required
			/>
			
			<Button type="submit" variant="primary" fullWidth {loading}>
				{mode === 'login' ? 'Sign In' : 'Create Account'}
			</Button>
		</form>
		
		<!-- Footer -->
		<p class="text-center text-sm text-gray-600 mt-6">
			Secure authentication with session management
		</p>
	</div>
</div>
