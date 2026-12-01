import {Link, Outlet} from 'react-router-dom';

const PORTFOLIO_URL = 'https://cristian-nass.web.app';

const Layout = () => (
  <div className="site">
    <a className="skip-link" href="#content">
      Skip to content
    </a>
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="logo" aria-label="Cristian Nass blog home">
          CN<span className="logo__dot">.</span>
          <span className="logo__label">Blog</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          <Link to="/" className="site-nav__link">
            Posts
          </Link>
          <a href={PORTFOLIO_URL} className="site-nav__link site-nav__cta">
            Portfolio ↗
          </a>
        </nav>
      </div>
    </header>

    <main id="content" className="site-main">
      <Outlet />
    </main>

    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} Cristian Nass</p>
        <ul className="site-footer__links">
          <li>
            <a href={PORTFOLIO_URL}>Portfolio</a>
          </li>
          <li>
            <a href="https://github.com/Cristian-Nass">GitHub</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/cristnass">LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  </div>
);

export default Layout;
