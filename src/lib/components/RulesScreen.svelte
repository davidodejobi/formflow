<script lang="ts">
	import type { Department } from '$lib/content';

	let {
		department,
		rank,
		onnext,
		onback
	}: {
		department: Department;
		rank: 1 | 2 | 3;
		onnext: () => void;
		onback: () => void;
	} = $props();

	const rankWord = $derived(
		rank === 1 ? 'top choice' : rank === 2 ? 'second choice' : 'third choice'
	);
</script>

<section>
	<p class="text-xs uppercase tracking-widest text-[var(--text-muted)]">Your {rankWord}</p>
	<h2 class="mt-1 font-serif text-2xl leading-tight">{department.name}</h2>
	<p class="mt-1 text-sm text-[var(--text-muted)]">{department.tagline}</p>

	<div class="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
		<h3 class="font-serif text-lg">What you're stepping into</h3>
		<p class="mt-3 leading-relaxed text-[var(--text)] whitespace-pre-line">{department.rules}</p>
	</div>

	<button
		type="button"
		onclick={onnext}
		class="mt-6 w-full rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition hover:opacity-95"
	>
		Continue
	</button>
	<button
		type="button"
		onclick={onback}
		class="mt-3 w-full text-sm text-[var(--text-muted)] underline"
	>
		Back
	</button>
</section>
