import './CardTabs.scss';

const tabs = ['About card', 'Rates and conditions', 'Cashback', 'FAQ'];

function CardTabs() {
  return (
    <nav className="card-tabs" aria-label="Card information">
      <ul className="card-tabs__list">
        {tabs.map((tab, index) => (
          <li key={tab}>
            <a
              className={`card-tabs__link${index === 0 ? ' card-tabs__link--active' : ''}`}
              href="#about"
              aria-current={index === 0 ? 'page' : undefined}
            >
              {tab}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default CardTabs;