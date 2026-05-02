<script lang="ts">
	import { findDepartment } from '$lib/content';
	import type { WizardState } from '$lib/wizard';

	let {
		state,
		onsubmit,
		onback,
		onedit
	}: {
		state: WizardState;
		onsubmit: () => void;
		onback: () => void;
		onedit: (target: 'basics' | 'pick1' | 'pick2' | 'pick3') => void;
	} = $props();

	const pick1Name = $derived(findDepartment(state.pick1)?.name ?? '');
	const pick2Name = $derived(findDepartment(state.pick2)?.name ?? '');
	const pick3Name = $derived(findDepartment(state.pick3)?.name ?? '');

	const currentNames = $derived(
		state.currentDepartments.map((id) => {
			if (id === 'none') return 'None / new worker';
			return findDepartment(id)?.name ?? id;
		})
	);
</script>

<section>
	<h2 class="font-serif text-2xl leading-tight">Review your answers</h2>
	<p class="mt-1 text-sm text-[var(--text-muted)]">
		Tap any section to go back and edit before you submit.
	</p>

	<div class="mt-6 space-y-3">
		<button
			type="button"
			onclick={() => onedit('basics')}
			class="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left hover:border-[var(--accent)]"
		>
			<div class="text-xs uppercase tracking-widest text-[var(--text-muted)]">About you</div>
			<div class="mt-1 font-serif text-lg">{state.fullName}</div>
			<div class="text-sm text-[var(--text-muted)]">{state.phone}</div>
			<div class="mt-2 text-sm">
				<span class="text-[var(--text-muted)]">Currently in:</span> {currentNames.join(', ')}
			</div>
		</button>

		<button
			type="button"
			onclick={() => onedit('pick1')}
			class="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left hover:border-[var(--accent)]"
		>
			<div class="text-xs uppercase tracking-widest text-[var(--text-muted)]">1st choice</div>
			<div class="mt-1 font-serif text-lg">{pick1Name}</div>
		</button>

		<button
			type="button"
			onclick={() => onedit('pick2')}
			class="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left hover:border-[var(--accent)]"
		>
			<div class="text-xs uppercase tracking-widest text-[var(--text-muted)]">2nd choice</div>
			<div class="mt-1 font-serif text-lg">{pick2Name}</div>
		</button>

		<button
			type="button"
			onclick={() => onedit('pick3')}
			class="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left hover:border-[var(--accent)]"
		>
			<div class="text-xs uppercase tracking-widest text-[var(--text-muted)]">3rd choice</div>
			<div class="mt-1 font-serif text-lg">
				{#if pick3Name}{pick3Name}{:else}<span class="text-[var(--text-muted)]">Skipped</span>{/if}
			</div>
		</button>
	</div>

	<div class="flex gap-3 pt-6">
		<button
			type="button"
			onclick={onback}
			class="rounded-xl border border-[var(--border)] px-5 py-3 text-[var(--text-muted)]"
		>
			Back
		</button>
		<button
			type="button"
			onclick={onsubmit}
			class="flex-1 rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition hover:opacity-95"
		>
			Submit
		</button>
	</div>
</section>
