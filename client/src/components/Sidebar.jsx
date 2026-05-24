import { NavLink } from 'react-router-dom';
const items = [
  { to: '/dashboard',  label: 'Overview',   icon: '📊' },
  { to: '/upload',     label: 'Drone Upload', icon: '🚁' },
  { to: '/live',       label: 'Live Monitor', icon: '📡' },
  { to: '/detections', label: 'Detections',  icon: '🚨' },
  { to: '/reports',    label: 'Reports',     icon: '📝' },
  { to: '/map',        label: 'Area Map',    icon: '🗺️' },
  { to: '/admin',      label: 'Admin',       icon: '🛡️', adminOnly: true },
];
export default function Sidebar({ role }) {
  return (
    <aside className="hidden md:block w-60 shrink-0 border-r border-slate-200 dark:border-slate-800 p-3">
      <div className="space-y-1">
        {items.filter(i => !i.adminOnly || role === 'admin').map(i => (
          <NavLink key={i.to} to={i.to}
            className={({isActive}) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${isActive
                ? 'bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
            <span>{i.icon}</span>{i.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
