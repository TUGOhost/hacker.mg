import { useState } from 'react';

type NavItem = {
  id: string;
  label: string;
};

type Props = {
  items: NavItem[];
  activeId: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

const Navbar = ({ items, activeId, theme, onToggleTheme }: Props) => {
  const [open, setOpen] = useState(false);

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setOpen(false);
  };

  return (
    <header className="nav">
      <div className="nav__brand" aria-label="hacker.mg logo">
        <span className="nav__mark" />
        <div>
          <p className="nav__title">hacker.mg</p>
          <p className="nav__subtitle">MG193_7</p>
        </div>
      </div>
      <div className="nav__actions">
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? '☾' : '☀︎'}
        </button>
        <button
          className="nav__burger"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav className={`nav__links ${open ? 'nav__links--open' : ''}`} aria-label="Primary">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav__link ${activeId === item.id ? 'nav__link--active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
