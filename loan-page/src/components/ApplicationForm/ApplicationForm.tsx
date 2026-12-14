import { useState } from 'react';
import type { ChangeEvent, CSSProperties, FormEvent } from 'react';
import './ApplicationForm.scss';

const MIN = 15000;
const MAX = 600000;

interface FieldConfig {
  name: string;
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

const formatAmount = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

function ApplicationForm() {
  const [amount, setAmount] = useState(150000);
  const progress = ((amount - MIN) / (MAX - MIN)) * 100;

  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(event.target.value));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="apply" id="apply">
      <form className="apply__form" onSubmit={handleSubmit}>
        <div className="apply__top">
          <div className="apply__left">
            <div className="apply__head">
              <h2 className="apply__title">Customize your card</h2>
              <p className="apply__step">Step 1 of 5</p>
            </div>
            <div className="apply__amount">
              <label className="apply__amount-label" htmlFor="amount">
                Select amount
              </label>
              <output className="apply__amount-value" htmlFor="amount">
                {formatAmount(amount)}
              </output>
              <input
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
          {fields.map((field) => (
            <div className="apply__field" key={field.name}>
              <label className="apply__label" htmlFor={`field-${field.name}`}>
                {field.label}
                {field.required && <span className="apply__required"> *</span>}
              </label>
              {field.type === 'select' ? (
                <div className="apply__select-wrap">
                  <select
                    className="apply__input apply__input--select"
                    id={`field-${field.name}`}
                    name={field.name}
                    defaultValue={terms[0]}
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
                <input
                  className="apply__input"
                  id={`field-${field.name}`}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  maxLength={field.maxLength}
                  inputMode={field.inputMode}
                />
              )}
            </div>
          ))}
        </div>

        <button className="apply__button" type="submit">
          Continue
        </button>
      </form>
    </section>
  );
}

export default ApplicationForm;