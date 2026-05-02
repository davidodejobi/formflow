<script lang="ts">
	import type { Department } from '$lib/content';

	let {
		department,
		onclick
	}: { department: Department; onclick: () => void } = $props();
</script>

<button
	type="button"
	{onclick}
	class="group w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition hover:-translate-y-px hover:border-[var(--accent)] hover:shadow-sm active:scale-[0.99]"
>
	<div class="flex items-start justify-between gap-3">
		<div>
			<div class="font-serif text-lg leading-snug text-[var(--text)]">{department.name}</div>
			<div class="mt-1 text-sm text-[var(--text-muted)]">{department.tagline}</div>
		</div>
		<span
			class="mt-1 inline-block text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
			aria-hidden="true">→</span
		>
	</div>
</button>
