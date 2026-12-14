import { Link } from 'react-router-dom';
import './Footer.scss';

const links = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <Link to="/">
            <img src="/images/logo-neoflex.png" alt="Neoflex" width="158" height="50" />
          </Link>
          <address className="footer__contacts">
            <a className="footer__phone" href="tel:+74959842513">
              +7 (495) 984 25 13
            </a>
            <a className="footer__email" href="mailto:info@neoflex.ru">
              info@neoflex.ru
            </a>
          </address>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {links.map((link) => (
              <li key={link}>
                <a className="footer__link" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer__cookies">
          We use cookies to personalize our services and improve the user experience of our website.
          Cookies are small files containing information about previous visits to a website. If you
          do not want to use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  );
}

export default Footer;