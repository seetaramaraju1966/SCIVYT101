import { NAV_LINKS } from '../data/scivyt';

interface NavbarProps {
  activeSection: number;
}

const NAV_MAP = [0, 1, 2, 2, 3];

export function BrandLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
    </svg>
  );
}

export function Navbar({ activeSection }: NavbarProps) {
  const activeNavIndex = NAV_MAP[activeSection] ?? 0;

  return (
    <header className="nav">
      <a className="brand" href="#hero" aria-label="SCIVYT home">
        <BrandLogo />
        SCIVYT
      </a>
      <ul>
        {NAV_LINKS.map((link, index) => (
          <li key={link.href}>
            <a href={link.href} className={activeNavIndex === index ? 'on' : undefined}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a className="btn" href="#partner">
        Contact Us <span className="dot" />
      </a>
    </header>
  );
}
