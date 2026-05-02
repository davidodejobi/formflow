export type StepName =
	| 'welcome'
	| 'basics'
	| 'pick1'
	| 'rules1'
	| 'pick2'
	| 'rules2'
	| 'pick3'
	| 'rules3'
	| 'review'
	| 'submitting'
	| 'done'
	| 'error';

export type WizardState = {
	step: StepName;
	fullName: string;
	phone: string;
	currentDepartments: string[];
	pick1: string | null;
	pick2: string | null;
	pick3: string | null;
	errorMessage: string | null;
};

export function initialState(): WizardState {
	return {
		step: 'welcome',
		fullName: '',
		phone: '',
		currentDepartments: [],
		pick1: null,
		pick2: null,
		pick3: null,
		errorMessage: null
	};
}

export function next(state: WizardState): WizardState {
	switch (state.step) {
		case 'welcome':
			return { ...state, step: 'basics' };
		case 'basics':
			return { ...state, step: 'pick1' };
		case 'pick1':
			return { ...state, step: 'rules1' };
		case 'rules1':
			return { ...state, step: 'pick2' };
		case 'pick2':
			return { ...state, step: 'rules2' };
		case 'rules2':
			return { ...state, step: 'pick3' };
		case 'pick3':
			return { ...state, step: state.pick3 === null ? 'review' : 'rules3' };
		case 'rules3':
			return { ...state, step: 'review' };
		case 'review':
			return { ...state, step: 'submitting' };
		case 'submitting':
			return { ...state, step: 'done' };
		default:
			return state;
	}
}

export function back(state: WizardState): WizardState {
	switch (state.step) {
		case 'basics':
			return { ...state, step: 'welcome' };
		case 'pick1':
			return { ...state, step: 'basics' };
		case 'rules1':
			return { ...state, step: 'pick1' };
		case 'pick2':
			return { ...state, step: 'rules1' };
		case 'rules2':
			return { ...state, step: 'pick2' };
		case 'pick3':
			return { ...state, step: 'rules2' };
		case 'rules3':
			return { ...state, step: 'pick3' };
		case 'review':
			return { ...state, step: state.pick3 === null ? 'pick3' : 'rules3' };
		case 'error':
			return { ...state, step: 'review', errorMessage: null };
		default:
			return state;
	}
}

export function pickedDepartmentIds(state: WizardState): string[] {
	return [state.pick1, state.pick2, state.pick3].filter((id): id is string => id !== null);
}
