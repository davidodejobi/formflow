import { PUBLIC_APPS_SCRIPT_URL } from '$env/static/public';
import { departments, findDepartment } from './content';
import type { WizardState } from './wizard';

export type SubmitResult = { ok: true } | { ok: false; error: string };

export function buildRow(state: WizardState): Record<string, string> {
	const nameOf = (id: string | null) => findDepartment(id)?.name ?? '';

	const cur = Object.fromEntries(
		[...departments.map((d) => d.id), 'none'].map((id) => [
			`cur_${id}`,
			state.currentDepartments.includes(id) ? 'Y' : ''
		])
	);

	return {
		full_name: state.fullName.trim(),
		phone: state.phone.trim(),
		...cur,
		choice_1: nameOf(state.pick1),
		choice_2: nameOf(state.pick2),
		choice_3: nameOf(state.pick3),
		schema_version: 'v0'
	};
}

export async function submitForm(state: WizardState): Promise<SubmitResult> {
	if (!PUBLIC_APPS_SCRIPT_URL || PUBLIC_APPS_SCRIPT_URL.includes('REPLACE_ME')) {
		return {
			ok: false,
			error: 'Submission endpoint is not configured. Set PUBLIC_APPS_SCRIPT_URL.'
		};
	}

	const row = buildRow(state);

	try {
		const res = await fetch(PUBLIC_APPS_SCRIPT_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'text/plain;charset=utf-8' },
			body: JSON.stringify({ schema_version: 'v0', row }),
			redirect: 'follow'
		});
		if (!res.ok) return { ok: false, error: `Server returned ${res.status}` };

		const text = await res.text();
		const trimmed = text.trim();

		// HTML response = Apps Script bounced us to a Google login page,
		// which means the Web App is deployed with restricted access.
		if (trimmed.startsWith('<')) {
			return {
				ok: false,
				error:
					'Submission endpoint returned HTML (likely a Google login page). The Apps Script Web App must be deployed with "Who has access: Anyone".'
			};
		}

		try {
			const data = JSON.parse(trimmed);
			if (data && data.ok === false) {
				return { ok: false, error: data.error ?? 'Unknown error' };
			}
			return { ok: true };
		} catch {
			// Couldn't parse — assume the network call went through (Apps Script
			// often returns opaque/CORS-stripped responses on the redirect target).
			return { ok: true };
		}
	} catch (err) {
		return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
	}
}
