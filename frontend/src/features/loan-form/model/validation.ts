export type FieldName =
  | 'lastName'
  | 'firstName'
  | 'patronymic'
  | 'term'
  | 'email'
  | 'birthDate'
  | 'passportSeries'
  | 'passportNumber';

export type FormValues = Record<FieldName, string>;
export type FormErrors = Partial<Record<FieldName, string>>;

export const initialValues: FormValues = {
  lastName: '',
  firstName: '',
  patronymic: '',
  term: '6 month',
  email: '',
  birthDate: '',
  passportSeries: '',
  passportNumber: '',
};

const MIN_AGE = 20;
const MAX_AGE = 70;
const NAME_PATTERN = /^\p{L}[\p{L}\s'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateName(value: string, label: string, required: boolean): string | undefined {
  const name = value.trim();
  if (!name) return required ? `Enter your ${label}` : undefined;
  if (!NAME_PATTERN.test(name)) return 'Use letters, spaces or hyphens only';
  return undefined;
}

function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (!EMAIL_PATTERN.test(email)) return 'Incorrect email address';
  return undefined;
}

function getAge(birth: Date, today: Date): number {
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age -= 1;
  return age;
}


function validateBirthDate(value: string): string | undefined {
  const message = 'Incorrect date of birth';
  if (!value) return message;
  const birth = new Date(`${value}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return message;
  const today = new Date();
  if (birth > today) return message;
  const age = getAge(birth, today);
  if (age < MIN_AGE) return `You must be at least ${MIN_AGE} years old`;
  if (age > MAX_AGE) return `You must be no older than ${MAX_AGE} years`;
  return undefined;
}


function validateDigits(value: string, length: number, label: string): string | undefined {
  if (!/^\d+$/.test(value) || value.length !== length) {
    return `The ${label} must be ${length} digits`;
  }
  return undefined;
}

export function validateForm(values: FormValues): FormErrors {
  return {
    lastName: validateName(values.lastName, 'last name', true),
    firstName: validateName(values.firstName, 'first name', true),
    patronymic: validateName(values.patronymic, 'patronymic', false),
    email: validateEmail(values.email),
    birthDate: validateBirthDate(values.birthDate),
    passportSeries: validateDigits(values.passportSeries, 4, 'series'),
    passportNumber: validateDigits(values.passportNumber, 6, 'number'),
  };
}
