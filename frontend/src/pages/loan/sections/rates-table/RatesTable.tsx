import './RatesTable.scss';

const rows = [
  { name: 'Card currency', values: ['Rubles, dollars, euro'] },
  { name: 'Interest free period', values: ['0% up to 160 days'] },
  { name: 'Payment system', values: ['Mastercard, Visa'] },
  { name: 'Maximum credit limit on the card', values: ['600 000 ₽'] },
  {
    name: 'Replenishment and withdrawal',
    values: ['At any ATM. Top up your credit card for free with cash or transfer from other cards'],
  },
  { name: 'Max cashback per month', values: ['15 000 ₽'] },
  {
    name: 'Transaction Alert',
    values: [
      '60 ₽ — SMS or push notifications',
      '0 ₽ — card statement, information about transactions in the online bank',
    ],
  },
];

export function RatesTable() {
  return (
    <section className="rates">
      <dl className="rates__list">
        {rows.map((row) => (
          <div className="rates__row" key={row.name}>
            <dt className="rates__name">{row.name}</dt>
            <dd className="rates__value">
              {row.values.map((value) => (
                <span className="rates__line" key={value}>
                  {value}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}