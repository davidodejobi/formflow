<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { back, initialState, next, type StepName, type WizardState } from '$lib/wizard';
	import { hasErrors, validateBasics, type FieldErrors } from '$lib/validation';
	import {
		church,
		currentDepartmentExtras,
		departments,
		findDepartment
	} from '$lib/content';
	import { submitForm } from '$lib/submit';
	import ProgressDots from '$lib/components/ProgressDots.svelte';
	import DepartmentCard from '$lib/components/DepartmentCard.svelte';
	import BasicsForm from '$lib/components/BasicsForm.svelte';
	import RulesScreen from '$lib/components/RulesScreen.svelte';
	import ReviewScreen from '$lib/components/ReviewScreen.svelte';
	import DoneScreen from '$lib/components/DoneScreen.svelte';

	const STORAGE_KEY = 'serve_wizard_v0';

	let wizard: WizardState = $state(initialState());
	let basicsErrors: FieldErrors = $state({});

	const progressIndex = $derived.by(() => {
		const map: Record<StepName, number> = {
			welcome: 0,
			basics: 0,
			pick1: 1,
			rules1: 1,
			pick2: 2,
			rules2: 2,
			pick3: 3,
			rules3: 3,
			review: 4,
			submitting: 4,
			done: 4,
			error: 4
		};
		return map[wizard.step];
	});

	function pickedSoFar(slot: 'pick1' | 'pick2' | 'pick3'): string[] {
		if (slot === 'pick1') return [];
		if (slot === 'pick2') return wizard.pick1 ? [wizard.pick1] : [];
		return [wizard.pick1, wizard.pick2].filter((x): x is string => Boolean(x));
	}

	function pickList(slot: 'pick1' | 'pick2' | 'pick3') {
		const exclude = pickedSoFar(slot);
		return departments.filter((d) => !exclude.includes(d.id));
	}

	function onPick(slot: 'pick1' | 'pick2' | 'pick3', id: string) {
		wizard[slot] = id;
		wizard = next(wizard);
	}

	function onSkipPick3() {
		wizard.pick3 = null;
		wizard.step = 'review';
	}

	function submitBasics() {
		basicsErrors = validateBasics({
			fullName: wizard.fullName,
			phone: wizard.phone,
			currentDepartments: wizard.currentDepartments
		});
		if (!hasErrors(basicsErrors)) {
			wizard = next(wizard);
		}
	}

	function jumpTo(target: 'basics' | 'pick1' | 'pick2' | 'pick3') {
		wizard.step = target;
	}

	async function doSubmit() {
		wizard.step = 'submitting';
		const result = await submitForm(wizard);
		if (result.ok) {
			wizard.step = 'done';
			try {
				sessionStorage.removeItem(STORAGE_KEY);
			} catch {
				// ignore
			}
		} else {
			wizard.errorMessage = result.error;
			wizard.step = 'error';
		}
	}

	$effect(() => {
		if (typeof window === 'undefined') return;
		if (wizard.step === 'done') return;
		try {
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(wizard));
		} catch {
			// ignore
		}
	});

	onMount(() => {
		try {
			const saved = sessionStorage.getItem(STORAGE_KEY);
			if (!saved) return;
			const parsed = JSON.parse(saved) as WizardState;
			if (parsed && parsed.step && parsed.step !== 'done') {
				wizard = parsed;
			}
		} catch {
			// ignore
		}
	});
</script>

<main class="min-h-screen bg-[var(--bg)]">
	<div class="mx-auto max-w-[540px] px-5 py-8">
		{#if wizard.step !== 'welcome' && wizard.step !== 'done'}
			<ProgressDots current={progressIndex} total={5} />
		{/if}

		{#key wizard.step}
			<div in:fade={{ duration: 180 }}>
				{#if wizard.step === 'welcome'}
					<header class="pt-6 text-center">
						<p
							class="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--text-muted)]"
						>
							{church.name}
						</p>

						<div class="mt-6 flex items-center justify-center gap-3" aria-hidden="true">
							<span class="block h-px w-10 bg-[var(--border)]"></span>
							<span class="block h-1 w-1 rounded-full bg-[var(--accent)]"></span>
							<span class="block h-px w-10 bg-[var(--border)]"></span>
						</div>

						<h1 class="mt-6 font-serif text-[2.1rem] leading-[1.1] tracking-tight md:text-4xl">
							{church.form_title}
						</h1>

						<p class="mt-2 font-serif text-base text-[var(--text-muted)] italic">
							for our workers
						</p>
					</header>

					<p class="mx-auto mt-8 max-w-[440px] text-center leading-relaxed text-[var(--text)]">
						{church.intro}
					</p>

					<button
						type="button"
						onclick={() => (wizard = next(wizard))}
						class="group mt-10 w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 font-medium text-white shadow-[0_1px_2px_rgba(12,74,79,0.15),0_8px_24px_rgba(12,74,79,0.12)] transition hover:opacity-95"
					>
						<span class="inline-flex items-center justify-center gap-2">
							Begin
							<span
								class="inline-block transition group-hover:translate-x-0.5"
								aria-hidden="true">→</span
							>
						</span>
					</button>

					<p class="mt-6 text-center text-xs text-[var(--text-muted)]">
						Takes about 3 minutes.
					</p>
				{:else if wizard.step === 'basics'}
					<BasicsForm
						bind:fullName={wizard.fullName}
						bind:phone={wizard.phone}
						bind:currentDepartments={wizard.currentDepartments}
						errors={basicsErrors}
						{departments}
						extras={currentDepartmentExtras}
						onsubmit={submitBasics}
						onback={() => (wizard = back(wizard))}
					/>
				{:else if wizard.step === 'pick1' || wizard.step === 'pick2' || wizard.step === 'pick3'}
					{@const slot = wizard.step}
					{@const list = pickList(slot)}
					<h2 class="font-serif text-2xl leading-tight">
						{slot === 'pick1' ? 'Your top choice' : slot === 'pick2' ? 'Second choice' : 'Third choice'}
						{#if slot === 'pick3'}<span
								class="text-base font-normal text-[var(--text-muted)]"
							>
								(optional)</span
							>{/if}
					</h2>
					<p class="mt-1 text-sm text-[var(--text-muted)]">
						{slot === 'pick1'
							? 'The department you want most.'
							: 'Tap one of the remaining departments.'}
					</p>
					<div class="mt-6 space-y-3">
						{#each list as d (d.id)}
							<DepartmentCard department={d} onclick={() => onPick(slot, d.id)} />
						{/each}
					</div>
					{#if slot === 'pick3'}
						<button
							type="button"
							onclick={onSkipPick3}
							class="mt-6 w-full rounded-xl border border-[var(--border)] px-6 py-3 text-[var(--text-muted)] hover:border-[var(--accent)]"
						>
							Skip third choice
						</button>
					{/if}
					<button
						type="button"
						onclick={() => (wizard = back(wizard))}
						class="mt-3 w-full text-sm text-[var(--text-muted)] underline"
					>
						Back
					</button>
				{:else if wizard.step === 'rules1' || wizard.step === 'rules2' || wizard.step === 'rules3'}
					{@const slot =
						wizard.step === 'rules1' ? 'pick1' : wizard.step === 'rules2' ? 'pick2' : 'pick3'}
					{@const rank = (wizard.step === 'rules1' ? 1 : wizard.step === 'rules2' ? 2 : 3) as
						| 1
						| 2
						| 3}
					{@const dept = findDepartment(wizard[slot])}
					{#if dept}
						<RulesScreen
							department={dept}
							{rank}
							onnext={() => (wizard = next(wizard))}
							onback={() => (wizard = back(wizard))}
						/>
					{/if}
				{:else if wizard.step === 'review'}
					<ReviewScreen
						state={wizard}
						onsubmit={doSubmit}
						onback={() => (wizard = back(wizard))}
						onedit={jumpTo}
					/>
				{:else if wizard.step === 'submitting'}
					<div class="flex flex-col items-center py-16 text-center">
						<div class="relative h-12 w-12">
							<span
								class="absolute inset-0 rounded-full border-2 border-[var(--border)]"
							></span>
							<span
								class="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--accent)]"
								style="animation: ring-spin 1.4s linear infinite"
							></span>
						</div>
						<p class="mt-7 font-serif text-lg text-[var(--text)]">
							Sending your preferences…
						</p>
						<p
							class="mt-2 text-sm text-[var(--text-muted)]"
							style="animation: pulse-soft 1.6s ease-in-out infinite"
						>
							This will only take a moment.
						</p>
					</div>
				{:else if wizard.step === 'done'}
					<DoneScreen message={church.thank_you} />
				{:else if wizard.step === 'error'}
					<div
						class="rounded-xl border bg-[var(--surface)] p-5"
						style="border-color: var(--error)"
					>
						<p class="font-medium" style="color: var(--error)">Couldn't submit</p>
						<p class="mt-2 text-sm text-[var(--text-muted)]">{wizard.errorMessage}</p>
						<button
							type="button"
							onclick={() => (wizard = back(wizard))}
							class="mt-5 w-full rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white"
						>
							Back to review
						</button>
					</div>
				{/if}
			</div>
		{/key}

		<footer class="mt-12 text-center text-xs text-[var(--text-muted)]">
			{church.name}
		</footer>
	</div>
</main>
