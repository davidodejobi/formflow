<script lang="ts">
	let { message }: { message: string } = $props();
</script>

<section class="py-12 text-center">
	<div
		class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/15"
	>
		<svg
			viewBox="0 0 24 24"
			class="h-8 w-8"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			style="color: var(--accent)"
			aria-hidden="true"
		>
			<polyline
				points="20 6 9 17 4 12"
				style="stroke-dasharray: 32; stroke-dashoffset: 32; animation: draw-check 520ms ease-out 220ms forwards;"
			></polyline>
		</svg>
	</div>

	<p class="mt-7 text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--text-muted)]">
		Received
	</p>
	<h2 class="mt-2 font-serif text-3xl leading-tight">Submitted</h2>

	<div class="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
		<span class="block h-px w-10 bg-[var(--border)]"></span>
		<span class="block h-1 w-1 rounded-full bg-[var(--accent)]"></span>
		<span class="block h-px w-10 bg-[var(--border)]"></span>
	</div>

	<p class="mx-auto mt-6 max-w-[420px] leading-relaxed text-[var(--text-muted)]">{message}</p>

	<p class="mt-10 font-serif text-sm italic text-[var(--text-muted)]">
		"…each one should use whatever gift he has received to serve others." — 1 Peter 4:10
	</p>
</section>
