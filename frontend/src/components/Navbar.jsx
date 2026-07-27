import { NavLink, Link } from 'react-router-dom';
import { Coffee, Plus, Home } from 'lucide-react';

const linkBase =
  'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors';
const linkActive = 'bg-espresso text-cream';
const linkIdle = 'text-espresso hover:bg-latte/50';

const Navbar = () => {
  return (
    <header
      className="sticky top-0 z-30 w-full border-b border-latte/60 bg-cream/80 backdrop-blur"
      data-testid="app-navbar"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          data-testid="brand-link"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-espresso text-caramel shadow-soft transition-transform group-hover:scale-[1.03]">
            <Coffee size={18} strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-espresso">
            Brew<span className="text-caramel">Log</span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkIdle}`
            }
            data-testid="nav-home-link"
          >
            <Home size={16} />
            <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink
            to="/new"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkIdle}`
            }
            data-testid="nav-new-brew-link"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New Brew</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
