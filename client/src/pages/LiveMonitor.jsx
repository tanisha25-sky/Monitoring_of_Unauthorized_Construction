import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function LiveMonitor() {
  const [alerts, setAlerts] = useState([]);
  useEffect(() => {
    const load = () => api.get('/alerts').then(r => setAlerts(r.data)).catch(()=>{});
    load();
    const id = setInterval(load, 8000); // poll
    return () => clearInterval(id);
  }, []);
  const color = { critical: 'bg-red-100 text-red-700', warning: 'bg-amber-100 text-amber-700', info: 'bg-blue-100 text-blue-700' };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Live Monitoring · Alerts</h1>
      <div className="grid md:grid-cols-2 gap-3">
        {alerts.length === 0 && <p className="text-slate-500">No alerts yet.</p>}
        {alerts.map(a => (
          <div key={a._id} className="card p-4 fade-in">
            <div className="flex justify-between">
              <h3 className="font-semibold">{a.title}</h3>
              <span className={`badge ${color[a.severity]}`}>{a.severity}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{a.message}</p>
            <p className="text-xs text-slate-400 mt-2">{new Date(a.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
