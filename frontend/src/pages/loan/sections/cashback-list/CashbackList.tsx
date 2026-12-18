import './CashbackList.scss';

const items = [
  { text: 'For food delivery, cafes and restaurants', value: '5%' },
  { text: 'In supermarkets with our subscription', value: '5%' },
  { text: 'In clothing stores and children’s goods', value: '2%' },
  { text: 'Other purchases and payment of services and fines', value: '1%' },
  { text: 'Shopping in online stores', value: 'up to 3%' },
  { text: 'Purchases from our partners', value: '30%' },
];

export function CashbackList() {
  return (
    <section className="cashback">
      <ul className="cashback__list">
        {items.map((item, index) => (
          <li
            key={item.text}
            className={`cashback__item${index % 2 === 1 ? ' cashback__item--teal' : ''}`}
          >
            <p className="cashback__text">{item.text}</p>
            <strong className="cashback__value">{item.value}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}