import './LoanHero.scss';

const stats = [
  {
    title: 'Up to 160 days',
    text: 'No percent',
    tooltip: 'When repaying the full debt up to 160 days.',
  },
  {
    title: 'Up to 600 000 ₽',
    text: 'Credit limit',
    tooltip: 'Over the limit will accrue percent',
  },
  {
    title: '0 ₽',
    text: 'Card service is free',
    tooltip: 'Promotion valid until December 31, 2022.',
  },
];

export function LoanHero() {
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
              {stats.map((stat, index) => (
                <li
                  className="loan-hero__stat"
                  key={stat.title}
                  tabIndex={0}
                  aria-describedby={`stat-tooltip-${index}`}
                >
                  <span className="loan-hero__stat-title">{stat.title}</span>
                  <span className="loan-hero__stat-text">{stat.text}</span>
                  <span className="loan-hero__tooltip" id={`stat-tooltip-${index}`} role="tooltip">
                    {stat.tooltip}
                  </span>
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