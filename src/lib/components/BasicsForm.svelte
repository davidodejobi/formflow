<script lang="ts">
	import type { CurrentDepartmentExtra, Department } from '$lib/content';
	import type { FieldErrors } from '$lib/validation';

	let {
		fullName = $bindable(''),
		phone = $bindable(''),
		currentDepartments = $bindable([] as string[]),
		errors,
		departments,
		extras,
		onsubmit,
		onback
	}: {
		fullName: string;
		phone: string;
		currentDepartments: string[];
		errors: FieldErrors;
		departments: Department[];
		extras: CurrentDepartmentExtra[];
		onsubmit: () => void;
		onback: () => void;
	} = $props();

	const allOptions = $derived([
		...departments.map((d) => ({ id: d.id, name: d.name })),
		...extras
	]);

	function toggle(id: string) {
		const present = currentDepartments.includes(id);
		if (present) {
			currentDepartments = currentDepartments.filter((x) => x !== id);
		} else if (id === 'none') {
			currentDepartments = ['none'];
		} else {
			currentDepartments = [...currentDepartments.filter((x) => x !== 'none'), id];
		}
	}
</script>

<form
	onsubmit={(e) => {
		e.preventDefault();
		onsubmit();
	}}
	class="space-y-6"
>
	<header>
		<h2 class="font-serif text-2xl leading-tight">Tell us about yourself</h2>
		<p class="mt-1 text-sm text-[var(--text-muted)]">
			A few details so we can place you correctly.
		</p>
	</header>

	<label class="block">
		<span class="text-sm font-medium">Full name</span>
		<input
			type="text"
			bind:value={fullName}
			autocomplete="name"
			placeholder="Adebayo Adeyemi"
			class="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
		/>
		{#if errors.fullName}
			<span class="mt-1 block text-sm" style="color: var(--error)">{errors.fullName}</span>
		{/if}
	</label>

	<label class="block">
		<span class="text-sm font-medium">Phone</span>
		<input
			type="tel"
			inputmode="tel"
			bind:value={phone}
			autocomplete="tel"
			placeholder="+234 803 0000000"
			class="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
		/>
		{#if errors.phone}
			<span class="mt-1 block text-sm" style="color: var(--error)">{errors.phone}</span>
		{/if}
	</label>

	<fieldset>
		<legend class="text-sm font-medium">Current departments</legend>
		<p class="mt-1 text-xs text-[var(--text-muted)]">
			Which departments do you currently serve in? Pick all that apply.
		</p>
		<div class="mt-3 grid grid-cols-1 gap-2">
			{#each allOptions as opt (opt.id)}
				{@const checked = currentDepartments.includes(opt.id)}
				<label
					class="flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition {checked
						? 'border-[var(--accent)] bg-[var(--accent-soft)]'
						: 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'}"
				>
					<input
						type="checkbox"
						class="sr-only"
						{checked}
						onchange={() => toggle(opt.id)}
					/>
					<span
						class="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border-2 {checked
							? 'border-[var(--accent)] bg-[var(--accent)]'
							: 'border-[var(--border)] bg-white'}"
					>
						{#if checked}
							<svg
								viewBox="0 0 24 24"
								class="h-3.5 w-3.5"
								fill="none"
								stroke="white"
								stroke-width="3"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<polyline points="20 6 9 17 4 12"></polyline>
							</svg>
						{/if}
					</span>
					<span class="text-[var(--text)]">{opt.name}</span>
				</label>
			{/each}
		</div>
		{#if errors.currentDepartments}
			<span class="mt-2 block text-sm" style="color: var(--error)">
				{errors.currentDepartments}
			</span>
		{/if}
	</fieldset>

	<div class="flex gap-3 pt-2">
		<button
			type="button"
			onclick={onback}
			class="rounded-xl border border-[var(--border)] px-5 py-3 text-[var(--text-muted)]"
		>
			Back
		</button>
		<button
			type="submit"
			class="flex-1 rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition hover:opacity-95"
		>
			Next
		</button>
	</div>
</form>
