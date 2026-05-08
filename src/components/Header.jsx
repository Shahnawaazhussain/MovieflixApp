import { useState, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import SearchBar from './SearchBar';
import { toast } from 'react-toastify';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Movies', to: '/movies' },
  { label: 'TV Shows', to: '/tv-shows' },
  { label: 'Watchlist', to: '/watchlist' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold tracking-wide text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-red-600 text-lg font-bold shadow-lg shadow-red-500/30">
            M
          </span>
          Movieflix
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-red-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block md:w-[340px]">
            <SearchBar />
          </div>
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-500"
            >
              Login
            </Link>
          )}
          <button
            onClick={() => setMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-white md:hidden"
            aria-label="Toggle menu"
          >
            <span className="text-lg">☰</span>
          </button>
        </div>
      </div>

      <div className={`${menuOpen ? 'max-h-96 py-4' : 'max-h-0'} overflow-hidden border-t border-white/10 transition-all duration-300 md:hidden`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
          <SearchBar className="w-full" />
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm transition ${isActive ? 'bg-red-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
