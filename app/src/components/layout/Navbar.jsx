import { Link, NavLink } from 'react-router-dom';
import { primaryNav, ctaButtons } from '../../constants/navigation';
import { ActionButton } from '../common/ActionButton';
import logo from '../../assets/media/shinwari-logo.png';

export const Navbar = () => (
  <header className="sticky top-0 z-30 border-b border-brand-black/10 bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <Link
        to="/"
        className="flex items-center gap-4 rounded-full bg-white/70 px-2 py-1 text-brand-black shadow-sm backdrop-blur"
      >
        <img
          src={logo}
          alt="Shinwari Jongara logo"
          className="h-16 w-16 rounded-full border-2 border-white object-cover shadow-[0_15px_30px_rgba(0,0,0,0.15)]"
        />
        <div className="leading-tight">
          <p className="text-2xl font-semibold uppercase tracking-[0.2em]">Shinwari Jongara</p>
          <p className="text-sm uppercase tracking-[0.5em] text-brand-black/60">Saddar • Peshawar</p>
        </div>
      </Link>
      <nav className="hidden items-center gap-6 text-sm font-medium text-brand-black/80 lg:flex">
        {primaryNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-brand-red' : 'hover:text-brand-red'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="hidden items-center gap-3 lg:flex">
        {ctaButtons.map((cta) => (
          <ActionButton key={cta.label} variant={cta.variant}>
            <Link to={cta.path}>{cta.label}</Link>
          </ActionButton>
        ))}
      </div>
    </div>
  </header>
);
