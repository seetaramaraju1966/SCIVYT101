import { OFFICES, PLATFORMS } from '../data/scivyt';
import { BrandLogo } from './Navbar';

export function Footer() {
  return (
    <footer>
      <div className="f-grid">
        <div>
          <a className="brand" href="#hero" style={{ marginBottom: 16 }}>
            <BrandLogo />
            SCIVYT
          </a>
          <p>Building intelligent platforms that turn complex data into actionable decisions.</p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            {PLATFORMS.map((platform) => (
              <li key={platform.name}>
                <a href="#ecosystem">{platform.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#hero">Home</a>
            </li>
            <li>
              <a href="#who">About</a>
            </li>
            <li>
              <a href="#ecosystem">Products</a>
            </li>
            <li>
              <a href="#partner">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li>
              <a href="#partner">Privacy Policy</a>
            </li>
            <li>
              <a href="#partner">Terms of Service</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Offices</h4>
          <div className="offices">
            {OFFICES.map((office) => (
              <div key={office.city}>
                <b>{office.city}</b>
                {office.address}
              </div>
            ))}
            <div>
              <a href="mailto:support@scivyt.com" style={{ color: 'var(--ink)' }}>
                support@scivyt.com
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="f-base">
        <span>© 2026 SCIVYT Research Technologies Pvt. Ltd.</span>
        <span>Innovate. Educate. Empower.</span>
      </div>
    </footer>
  );
}
