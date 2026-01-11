<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import Card from './ui/Card.svelte';
	import Input from './ui/Input.svelte';
	import Button from './ui/Button.svelte';
	import { Eye } from 'lucide-svelte';
	
	export let subject = '';
	export let htmlContent = '';
	export let onPreview: () => void;
	
	let editorElement: HTMLDivElement;
	let quill: any;
	
	onMount(async () => {
		// Dynamically import Quill to avoid SSR issues
		const Quill = (await import('quill')).default;
		
		quill = new Quill(editorElement, {
			theme: 'snow',
			placeholder: 'Write your email content here... Use {{FirstName}}, {{Company}} for personalization.',
			modules: {
				toolbar: [
					[{ header: [1, 2, 3, false] }],
					['bold', 'italic', 'underline', 'strike'],
					[{ color: [] }, { background: [] }],
					[{ list: 'ordered' }, { list: 'bullet' }],
					[{ align: [] }],
					['link', 'image'],
					['clean']
				]
			}
		});
		
		// Set initial content
		if (htmlContent) {
			quill.root.innerHTML = htmlContent;
		}
		
		// Listen for changes
		quill.on('text-change', () => {
			htmlContent = quill.root.innerHTML;
		});
	});
	
	onDestroy(() => {
		if (quill) {
			quill = null;
		}
	});
	
	export function getContent() {
		return quill?.root.innerHTML || '';
	}
</script>

<Card title="✉️ Email Content">
	<div class="space-y-4">
		<Input
			label="Subject"
			placeholder="Hello {{FirstName}}, welcome to {{Company}}!"
			bind:value={subject}
			required
		/>
		<small class="text-gray-600 block -mt-2">
			You can use placeholders like {'{{FirstName}}'}, {'{{Company}}'}, etc.
		</small>
		
		<div>
			<label class="block text-sm font-medium text-gray-700 mb-2">
				Email Content <span class="text-red-500">*</span>
			</label>
			<div 
				bind:this={editorElement} 
				class="bg-white border border-gray-300 rounded-lg"
				style="min-height: 300px;"
			></div>
			<small class="text-gray-600 block mt-2">
				Use placeholders like {'{{FirstName}}'}, {'{{Company}}'} in your content
			</small>
		</div>
		
		<div class="flex gap-2">
			<slot name="actions" />
			<Button variant="secondary" on:click={onPreview}>
				<Eye class="w-4 h-4 mr-2" />
				Preview
			</Button>
		</div>
	</div>
</Card>

<style>
	:global(.ql-toolbar) {
		border-top-left-radius: 0.5rem;
		border-top-right-radius: 0.5rem;
	}
	
	:global(.ql-container) {
		border-bottom-left-radius: 0.5rem;
		border-bottom-right-radius: 0.5rem;
		font-size: 16px;
	}
	
	:global(.ql-editor) {
		min-height: 300px;
	}
</style>