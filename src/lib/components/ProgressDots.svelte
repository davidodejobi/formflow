<script lang="ts">
	let { current, total }: { current: number; total: number } = $props();
</script>

<div class="flex justify-center gap-2 py-4" aria-label="Progress">
	{#each Array(total) as _, i (i)}
		{#if i < current}
			<span class="block h-2 w-2 rounded-full bg-[var(--accent)]"></span>
		{:else if i === current}
			<span class="block h-2 w-2 rounded-full ring-2 ring-[var(--accent)]"></span>
		{:else}
			<span class="block h-2 w-2 rounded-full bg-[var(--border)]"></span>
		{/if}
	{/each}
</div>
