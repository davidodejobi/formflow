import data from './departments.json';

export type Department = {
	id: string;
	name: string;
	tagline: string;
	rules: string;
};

export type CurrentDepartmentExtra = {
	id: string;
	name: string;
};

export type Church = {
	name: string;
	form_title: string;
	intro: string;
	thank_you: string;
};

export const church: Church = data.church;
export const departments: Department[] = data.departments;
export const currentDepartmentExtras: CurrentDepartmentExtra[] = data.current_department_extras;

export function findDepartment(id: string | null): Department | undefined {
	if (!id) return undefined;
	return departments.find((d) => d.id === id);
}
