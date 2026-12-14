import './LoanHero.scss';

const stats = [
  { title: 'Up to 160 days', text: 'No percent' },
  { title: 'Up to 600 000 ₽', text: 'Credit limit' },
  { title: '0 ₽', text: 'Card service is free' },
];

function LoanHero() {
  return (
    <section className="loan-hero">
      <div className="loan-hero__inner">
        <div className="loan-hero__banner">
          <div className="loan-hero__content">
            <h1 className="loan-hero__title">Platinum digital credit card</h1>
            <p className="loan-hero__text">
              Our best credit card. Suitable for everyday spending and shopping. Cash withdrawals and
              transfers without commission and interest.
            </p>
            <ul className="loan-hero__stats">
              {stats.map((stat) => (
                <li className="loan-hero__stat" key={stat.title}>
                  <span className="loan-hero__stat-title">{stat.title}</span>
                  <span className="loan-hero__stat-text">{stat.text}</span>
                </li>
              ))}
            </ul>
            <a className="loan-hero__button" href="#apply">
              Apply for card
            </a>
          </div>
          <img className="loan-hero__card" src="/images/card.jpg" alt="Platinum credit card" />
        </div>
      </div>
    </section>
  );
}

export default LoanHero;