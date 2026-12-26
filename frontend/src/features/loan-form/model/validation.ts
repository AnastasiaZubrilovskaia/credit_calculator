export type FieldName =
  | 'amount'
  | 'firstName'
  | 'lastName'
  | 'middleName'
  | 'term'
  | 'email'
  | 'birthdate'
  | 'passportSeries'
  | 'passportNumber';

export type FormValues = Record<FieldName, string>;

export const MIN_AMOUNT = 150000;
export const MAX_AMOUNT = 600000;
export const TERM_OPTIONS = ['6', '12', '18', '24'];

export const initialValues: FormValues = {
  amount: String(MIN_AMOUNT),
  firstName: '',
  lastName: '',
  middleName: '',
  term: '6',
  email: '',
  birthdate: '',
  passportSeries: '',
  passportNumber: '',
};

const NAME_PATTERN = /^\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:[ '-]\p{Script=Latin}[\p{Script=Latin}\p{M}]*)*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateName(value: string, label: string, required: boolean): string | undefined {
  const name = value.trim();
  if (!name) return required ? `Enter your ${label}` : undefined;
  if (!NAME_PATTERN.test(name)) return 'Use Latin letters, spaces, apostrophes or hyphens only';
  return undefined;
}

function validateBirthdate(value: string): string | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Enter a valid date of birth';

  const [year, month, day] = value.split('-').map(Number);
  const birthdate = new Date(year, month - 1, day);
  if (
    birthdate.getFullYear() !== year ||
    birthdate.getMonth() !== month - 1 ||
    birthdate.getDate() !== day
  ) {
    return 'Enter a valid date of birth';
  }

  const today = new Date();
  if (birthdate > today) return 'Date of birth cannot be in the future';

  let age = today.getFullYear() - year;
  if (
    today.getMonth() < month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() < day)
  ) {
    age -= 1;
  }

  return age < 18 ? 'You must be at least 18 years old' : undefined;
}

export function validateField(name: FieldName, value: string): string | undefined {
  switch (name) {
    case 'amount': {
      const amount = Number(value);
      if (!value || !Number.isInteger(amount)) return 'Enter an amount';
      if (amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
        return `Amount must be between ${MIN_AMOUNT.toLocaleString('en-US')} and ${MAX_AMOUNT.toLocaleString('en-US')}`;
      }
      return undefined;
    }
    case 'firstName':
      return validateName(value, 'first name', true);
    case 'lastName':
      return validateName(value, 'last name', true);
    case 'middleName':
      return validateName(value, 'middle name', false);
    case 'term':
      return TERM_OPTIONS.includes(value) ? undefined : 'Select a loan term';
    case 'email':
      if (!value.trim()) return 'Enter your email';
      return EMAIL_PATTERN.test(value.trim()) ? undefined : 'Enter a valid email address';
    case 'birthdate':
      return validateBirthdate(value);
    case 'passportSeries':
      return /^\d{4}$/.test(value) ? undefined : 'Passport series must be exactly 4 digits';
    case 'passportNumber':
      return /^\d{6}$/.test(value) ? undefined : 'Passport number must be exactly 6 digits';
  }
}
