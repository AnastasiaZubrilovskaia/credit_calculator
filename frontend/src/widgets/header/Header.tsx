import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/shared/ui';
import './Header.scss';

interface HeaderProps {
  links: { label: string; to: string }[];
  loanPath: string;
}

export function Header({ links, loanPath }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__logo" to={loanPath}>
          NeoBank
        </Link>
        <nav
          id="header-navigation"
          className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="header__list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  className="header__link"
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Button className="header__button" type="button">
          Online Bank
        </Button>
        <button
          className="header__menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>
    </header>
  );
}