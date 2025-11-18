import { adminNav } from '../../constants/navigation';
import { NavLink } from 'react-router-dom';

export const AdminSidebar = () => (
  <aside className="rounded-3xl border border-brand-black/10 bg-brand-black/5 p-6">
    <p className="text-sm uppercase tracking-[0.3em] text-brand-black/60">Admin</p>
    <nav className="mt-4 flex flex-col gap-2 text-sm font-semibold">
      {adminNav.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `rounded-2xl px-4 py-3 ${
              isActive ? 'bg-brand-black text-white' : 'text-brand-black hover:bg-brand-black/10'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);
