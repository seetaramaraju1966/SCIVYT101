import { RAIL_ITEMS } from '../data/scivyt';

interface ProgressRailProps {
  activeSection: number;
}

export function ProgressRail({ activeSection }: ProgressRailProps) {
  return (
    <nav className="rail" aria-label="Sections">
      {RAIL_ITEMS.map((item, index) => (
        <a
          key={item.href}
          href={item.href}
          className={activeSection === index ? 'on' : undefined}
        >
          {item.label}
          <i />
        </a>
      ))}
    </nav>
  );
}
