import { useState } from 'react';
import type { ChangeEvent, CSSProperties, FocusEvent, FormEvent } from 'react';
import { Button, Input, Label } from '@/shared/ui';
import './LoanForm.scss';
import { initialValues, validateForm } from './model/validation';
import type { FieldName, FormValues } from './model/validation';

const MIN = 15000;
const MAX = 600000;

interface FieldConfig {
  name: FieldName;
  label: string;
  type: 'text' | 'email' | 'date' | 'select';
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  inputMode?: 'numeric';
}

const terms = ['6 month', '12 month', '18 month', '24 month'];

const fields: FieldConfig[] = [
  { name: 'lastName', label: 'Your last name', type: 'text', placeholder: 'For Example Doe', required: true },
  { name: 'firstName', label: 'Your first name', type: 'text', placeholder: 'For Example Jhon', required: true },
  { name: 'patronymic', label: 'Your patronymic', type: 'text', placeholder: 'For Example Victorovich' },
  { name: 'term', label: 'Select term', type: 'select', required: true },
  { name: 'email', label: 'Your email', type: 'email', placeholder: 'test@gmail.com', required: true },
  { name: 'birthDate', label: 'Your date of birth', type: 'date', required: true },
  { name: 'passportSeries', label: 'Your passport series', type: 'text', placeholder: '0000', required: true, maxLength: 4, inputMode: 'numeric' },
  { name: 'passportNumber', label: 'Your passport number', type: 'text', placeholder: '000000', required: true, maxLength: 6, inputMode: 'numeric' },
];

const today = new Date().toLocaleDateString('sv-SE');

const formatAmount = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

export function LoanForm() {
  const [amount, setAmount] = useState(150000);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const progress = ((amount - MIN) / (MAX - MIN)) * 100;
  const errors = validateForm(values);

  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(event.target.value));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.name as FieldName;
    const isDigitsField = name === 'passportSeries' || name === 'passportNumber';
    const value = isDigitsField ? event.target.value.replace(/\D/g, '') : event.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const firstInvalid = fields.find((field) => errors[field.name]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid.name}`)?.focus();
    }
  };

  return (
    <section className="apply" id="apply">
      <form className="apply__form" onSubmit={handleSubmit} noValidate>
        <div className="apply__top">
          <div className="apply__left">
            <div className="apply__head">
              <h2 className="apply__title">Customize your card</h2>
              <p className="apply__step">Step 1 of 5</p>
            </div>
            <div className="apply__amount">
              <Label className="apply__amount-label" htmlFor="amount">
                Select amount
              </Label>
              <output className="apply__amount-value" htmlFor="amount">
                {formatAmount(amount)}
              </output>
              <Input
                className="apply__range"
                id="amount"
                name="amount"
                type="range"
                min={MIN}
                max={MAX}
                step={1000}
                value={amount}
                onChange={handleAmountChange}
                style={{ '--progress': `${progress}%` } as CSSProperties}
              />
              <div className="apply__range-limits">
                <span>{formatAmount(MIN)}</span>
                <span>{formatAmount(MAX)}</span>
              </div>
            </div>
          </div>
          <div className="apply__right">
            <h3 className="apply__chosen-title">You have chosen the amount</h3>
            <p className="apply__chosen-value">{formatAmount(amount)} ₽</p>
          </div>
        </div>

        <h3 className="apply__subtitle">Contact Information</h3>
        <div className="apply__fields">
          {fields.map((field) => {
            const id = `field-${field.name}`;
            const errorId = `error-${field.name}`;
            const isShown = Boolean(touched[field.name]) || submitted;
            const error = isShown ? errors[field.name] : undefined;
            const isValid =
              isShown &&
              !errors[field.name] &&
              field.type !== 'select' &&
              values[field.name].trim() !== '';
            const inputClass = [
              'apply__input',
              field.type === 'select' && 'apply__input--select',
              error && 'apply__input--error',
              isValid && 'apply__input--valid',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div className="apply__field" key={field.name}>
                <Label className="apply__label" htmlFor={id}>
                  {field.label}
                  {field.required && <span className="apply__required"> *</span>}
                </Label>
                {field.type === 'select' ? (
                  <div className="apply__select-wrap">
                    <select
                      className={inputClass}
                      id={id}
                      name={field.name}
                      value={values[field.name]}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required={field.required}
                    >
                      {terms.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div
                    className={`apply__control${field.type === 'date' ? ' apply__control--date' : ''}`}
                  >
                    <Input
                      className={inputClass}
                      id={id}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={values[field.name]}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required={field.required}
                      maxLength={field.maxLength}
                      inputMode={field.inputMode}
                      max={field.type === 'date' ? today : undefined}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? errorId : undefined}
                    />
                    {error && (
                      <span className="apply__icon apply__icon--error" aria-hidden="true">
                        ✕
                      </span>
                    )}
                    {isValid && (
                      <span className="apply__icon apply__icon--valid" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </div>
                )}
                {error && (
                  <p className="apply__error" id={errorId} role="alert">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <Button className="apply__button" type="submit">
          Continue
        </Button>
      </form>
    </section>
  );
}