import { useForm, useWatch } from 'react-hook-form';
import type { ChangeEvent, CSSProperties } from 'react';
import { Button, Input, Label, Select } from '@/shared/ui';
import './LoanForm.scss';
import {
  initialValues,
  MAX_AMOUNT,
  MIN_AMOUNT,
  TERM_OPTIONS,
  validateField,
} from './model/validation';
import type { FieldName, FormValues } from './model/validation';

interface FieldConfig {
  name: Exclude<FieldName, 'amount'>;
  label: string;
  type: 'text' | 'email' | 'date' | 'select';
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  inputMode?: 'numeric';
}

const fields: FieldConfig[] = [
  {
    name: 'lastName',
    label: 'Your last name',
    type: 'text',
    placeholder: 'For example Doe',
    required: true,
  },
  {
    name: 'firstName',
    label: 'Your first name',
    type: 'text',
    placeholder: 'For example John',
    required: true,
  },
  {
    name: 'middleName',
    label: 'Your middle name',
    type: 'text',
    placeholder: 'For example Alex',
  },
  { name: 'term', label: 'Loan term', type: 'select', required: true },
  {
    name: 'email',
    label: 'Your email',
    type: 'email',
    placeholder: 'test@gmail.com',
    required: true,
  },
  { name: 'birthdate', label: 'Your date of birth', type: 'date', required: true },
  {
    name: 'passportSeries',
    label: 'Passport series',
    type: 'text',
    placeholder: '0000',
    required: true,
    maxLength: 4,
    inputMode: 'numeric',
  },
  {
    name: 'passportNumber',
    label: 'Passport number',
    type: 'text',
    placeholder: '000000',
    required: true,
    maxLength: 6,
    inputMode: 'numeric',
  },
];

const today = new Date().toLocaleDateString('sv-SE');
const formatAmount = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

export function LoanForm() {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, touchedFields, isSubmitted, isSubmitSuccessful },
  } = useForm<FormValues>({
    defaultValues: initialValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const watchedValues = useWatch({ control, defaultValue: initialValues });
  const amount = watchedValues.amount ?? String(MIN_AMOUNT);
  const numericAmount = Number(amount);
  const sliderAmount = Number.isFinite(numericAmount)
    ? Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, numericAmount))
    : MIN_AMOUNT;
  const progress = ((sliderAmount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100;
  const amountVisible = touchedFields.amount || isSubmitted;
  const amountError = amountVisible && errors.amount?.message;
  const amountIsValid = amountVisible && !errors.amount && amount.trim() !== '';

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue('amount', event.currentTarget.value, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const onSubmit = () => undefined;

  return (
    <section className="apply" id="apply">
      <form className="apply__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="apply__top">
          <div className="apply__left">
            <div className="apply__head">
              <h2 className="apply__title">Prescoring application</h2>
              <p className="apply__step">Step 1 of 5</p>
            </div>
            <div className="apply__amount">
              <Label className="apply__amount-label" htmlFor="amount">
                Select amount
              </Label>
              <div className="apply__amount-input-wrap">
                <Input
                  {...register('amount', { validate: (value) => validateField('amount', value) })}
                  className={[
                    'apply__input',
                    'apply__amount-input',
                    amountError && 'apply__input--error',
                    amountIsValid && 'apply__input--valid',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  id="amount"
                  type="number"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={1000}
                  inputMode="numeric"
                  aria-invalid={amountError ? true : undefined}
                  aria-describedby={amountError ? 'error-amount' : undefined}
                />
                <span className="apply__amount-currency" aria-hidden="true">
                  ₽
                </span>
                {amountError && (
                  <span className="apply__icon apply__icon--error" aria-hidden="true">
                    ✕
                  </span>
                )}
                {amountIsValid && (
                  <span className="apply__icon apply__icon--valid" aria-hidden="true">
                    ✓
                  </span>
                )}
              </div>
              {amountError && (
                <p className="apply__error" id="error-amount" role="alert">
                  {amountError}
                </p>
              )}
              <Input
                className="apply__range"
                id="amount-slider"
                name="amount-slider"
                type="range"
                min={MIN_AMOUNT}
                max={MAX_AMOUNT}
                step={1000}
                value={sliderAmount}
                onChange={handleSliderChange}
                style={{ '--progress': `${progress}%` } as CSSProperties}
                aria-label="Select loan amount"
                aria-valuetext={`${formatAmount(sliderAmount)} rubles`}
              />
              <div className="apply__range-limits">
                <span>{formatAmount(MIN_AMOUNT)} ₽</span>
                <span>{formatAmount(MAX_AMOUNT)} ₽</span>
              </div>
            </div>
          </div>
          <div className="apply__right">
            <h3 className="apply__chosen-title">You have chosen the amount</h3>
            <p className="apply__chosen-value">{formatAmount(sliderAmount)} ₽</p>
          </div>
        </div>

        <h3 className="apply__subtitle">Contact Information</h3>
        <div className="apply__fields">
          {fields.map((field) => {
            const id = `field-${field.name}`;
            const errorId = `error-${field.name}`;
            const fieldError = errors[field.name]?.message;
            const showError = (touchedFields[field.name] || isSubmitted) && fieldError;
            const value = watchedValues[field.name] ?? '';
            const isValid =
              (touchedFields[field.name] || isSubmitted) &&
              !fieldError &&
              value.trim() !== '';
            const inputClass = [
              'apply__input',
              field.type === 'select' && 'apply__input--select',
              showError && 'apply__input--error',
              isValid && 'apply__input--valid',
            ]
              .filter(Boolean)
              .join(' ');
            const fieldRegistration = register(field.name, {
              validate: (value) => validateField(field.name, value),
            });

            return (
              <div className="apply__field" key={field.name}>
                <Label className="apply__label" htmlFor={id}>
                  {field.label}
                  {field.required && <span className="apply__required"> *</span>}
                </Label>
                {field.type === 'select' ? (
                  <div className="apply__control apply__select-wrap">
                    <Select
                      {...fieldRegistration}
                      className={inputClass}
                      id={id}
                      options={TERM_OPTIONS.map((term) => ({
                        value: term,
                        label: `${term} months`,
                      }))}
                      aria-invalid={showError ? true : undefined}
                      aria-describedby={showError ? errorId : undefined}
                    />
                    {showError && (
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
                ) : (
                  <div className={`apply__control${field.type === 'date' ? ' apply__control--date' : ''}`}>
                    <Input
                      {...fieldRegistration}
                      className={inputClass}
                      id={id}
                      type={field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                      maxLength={field.maxLength}
                      inputMode={field.inputMode}
                      max={field.type === 'date' ? today : undefined}
                      aria-invalid={showError ? true : undefined}
                      aria-describedby={showError ? errorId : undefined}
                    />
                    {showError && (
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
                {showError && (
                  <p className="apply__error" id={errorId} role="alert">
                    {fieldError}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {isSubmitSuccessful && (
          <p className="apply__success" role="status">
            Your prescoring details have been validated.
          </p>
        )}
        <Button className="apply__button" type="submit">
          Continue
        </Button>
      </form>
    </section>
  );
}
