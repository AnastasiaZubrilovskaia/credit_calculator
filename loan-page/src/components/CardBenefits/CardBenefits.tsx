import './CardBenefits.scss';

const benefits = [
  {
    icon: 'Money_duotone',
    title: 'Up to 50 000 ₽',
    text: 'Cash and transfers without commission and percent',
    blue: false,
    wide: false,
  },
  {
    icon: 'Calendar_duotone',
    title: 'Up to 160 days',
    text: 'Without percent on the loan',
    blue: true,
    wide: false,
  },
  {
    icon: 'Clock_duotone',
    title: 'Free delivery',
    text: 'We will deliver your card by courier at a convenient place and time for you',
    blue: false,
    wide: false,
  },
  {
    icon: 'Bag_duotone',
    title: 'Up to 12 months',
    text: 'No percent. For equipment, clothes and other purchases in installments',
    blue: true,
    wide: true,
  },
  {
    icon: 'Credit card_duotone',
    title: 'Convenient deposit and withdrawal',
    text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
    blue: false,
    wide: true,
  },
];

function CardBenefits() {
  return (
    <section className="card-benefits" id="about">
      <ul className="card-benefits__list">
        {benefits.map((item) => (
          <li
            key={item.title}
            className={`card-benefits__item${item.blue ? ' card-benefits__item--blue' : ''}${
              item.wide ? ' card-benefits__item--wide' : ''
            }`}
          >
            <img
              className="card-benefits__icon"
              src={`/images/${item.icon}.svg`}
              alt=""
              width="40"
              height="40"
            />
            <h2 className="card-benefits__title">{item.title}</h2>
            <p className="card-benefits__text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CardBenefits;