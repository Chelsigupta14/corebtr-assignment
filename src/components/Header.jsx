import logoImage from './img/logo.webp';

function Header({ menuOpen, setMenuOpen }) {
  const links = [
    ['#home', 'Home'],
    ['#about', 'About Dr. ZV'],
    ['#courses', 'CoreBTR Offline'],
    ['#courses', 'CoreBTR Bootcamp'],
    ['#courses', 'CoreBTR Books'],
    ['#courses', 'Buy New Plans'],
    ['#schedule', 'Schedules'],
    ['#results', 'Results'],
    ['#contact', 'Blogs'],
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="logo" aria-label="CoreBTR home">
          <img src={logoImage} alt="CoreBTR" />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map(([href, label]) => {
            const hasDropdown = ['CoreBTR Books', 'Buy New Plans', 'Schedules', 'Results'].includes(label);
            return (
              <a href={href} key={label}>
                {label}
                {hasDropdown && <span aria-hidden="true">v</span>}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a className="login-btn" href="#contact">Login |<br /> Signup</a>
        </div>

        <button
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          type="button"
        >
          <span />
        </button>
      </div>

      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {links.map(([href, label]) => (
          <a href={href} onClick={() => setMenuOpen(false)} key={label}>{label}</a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)}>Login | Signup</a>
      </div>
    </header>
  );
}

export default Header;
