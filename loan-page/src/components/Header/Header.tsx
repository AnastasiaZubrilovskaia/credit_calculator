import { Link, NavLink } from 'react-router-dom';
import './Header.scss';

const links = [
  { label: 'Product', href: '/loan#about' },
  { label: 'Account', href: '/loan#how-to-get' },
  { label: 'Resources', href: '/loan#apply' },
];

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__logo" to="/loan">
          NeoBank
        </Link>
        <nav className="header__nav" aria-label="Main navigation">
          <ul className="header__list">
            <li>
              <NavLink className="header__link" to="/loan">
                Credit card
              </NavLink>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a className="header__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="header__button" type="button">
          Online Bank
        </button>
      </div>
    </header>
  );
}

export default Header;