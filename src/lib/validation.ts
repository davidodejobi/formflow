export type FieldErrors = {
	fullName?: string;
	phone?: string;
	currentDepartments?: string;
};

export function validateBasics(input: {
	fullName: string;
	phone: string;
	currentDepartments: string[];
}): FieldErrors {
	const errors: FieldErrors = {};

	const name = input.fullName.trim();
	if (name.length < 2) {
		errors.fullName = 'Please enter your full name.';
	}

	const phone = input.phone.trim();
	const phoneShape = /^[+\d\s\-()]+$/.test(phone);
	const digitCount = phone.replace(/\D/g, '').length;
	if (!phoneShape || digitCount < 7) {
		errors.phone = 'Please enter a valid phone number.';
	}

	if (input.currentDepartments.length === 0) {
		errors.currentDepartments =
			'Pick at least one — choose "None / new worker" if you don\'t currently serve in any.';
	} else if (input.currentDepartments.includes('none') && input.currentDepartments.length > 1) {
		errors.currentDepartments =
			'"None / new worker" can\'t be combined with other departments.';
	}

	return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
	return Object.keys(errors).length > 0;
}
