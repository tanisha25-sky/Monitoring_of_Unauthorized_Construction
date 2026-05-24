import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-brand-600 dark:text-brand-500">
          <span className="h-7 w-7 rounded bg-brand-600 text-white grid place-items-center">M</span>
          MCD Monitor
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm">
          <NavLink to="/" end className={({isActive})=>isActive?'text-brand-600':'text-slate-600 dark:text-slate-300'}>Home</NavLink>
          {user && <NavLink to="/dashboard" className="text-slate-600 dark:text-slate-300">Dashboard</NavLink>}
          {user && <NavLink to="/map" className="text-slate-600 dark:text-slate-300">Map</NavLink>}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggle} className="btn-ghost px-2 py-1 text-sm">{dark ? '☀️' : '🌙'}</button>
          {user ? (
            <>
              <span className="text-xs text-slate-500 hidden sm:inline">{user.name} · {user.role}</span>
              <button onClick={logout} className="btn-ghost text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
