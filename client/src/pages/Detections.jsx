import { useEffect, useMemo, useState } from 'react';
import api from '../utils/api';

const riskColor = { low: 'bg-emerald-100 text-emerald-700', medium: 'bg-amber-100 text-amber-700', high: 'bg-red-100 text-red-700' };
const statusColor = { open: 'bg-blue-100 text-blue-700', investigating: 'bg-amber-100 text-amber-700', resolved: 'bg-emerald-100 text-emerald-700', rejected: 'bg-slate-200 text-slate-700' };

export default function Detections() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState({ zone: '', risk: '', status: '' });
  useEffect(() => { api.get('/reports').then(r => setRows(r.data)).catch(()=>{}); }, []);
  const filtered = useMemo(() => rows.filter(r =>
    (!q.zone || r.zone?.toLowerCase().includes(q.zone.toLowerCase())) &&
    (!q.risk || r.risk === q.risk) &&
    (!q.status || r.status === q.status)
  ), [rows, q]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Unauthorized Construction Detections</h1>
      <div className="card p-3 grid grid-cols-1 md:grid-cols-4 gap-2">
        <input className="input" placeholder="Filter by zone" value={q.zone} onChange={e=>setQ({...q,zone:e.target.value})} />
        <select className="input" value={q.risk} onChange={e=>setQ({...q,risk:e.target.value})}>
          <option value="">All risks</option><option>low</option><option>medium</option><option>high</option>
        </select>
        <select className="input" value={q.status} onChange={e=>setQ({...q,status:e.target.value})}>
          <option value="">All statuses</option><option>open</option><option>investigating</option><option>resolved</option><option>rejected</option>
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800/60 text-left">
            <tr><th className="p-3">Zone</th><th>Ward</th><th>Description</th><th>Risk</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r._id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="p-3">{r.zone || '-'}</td>
                <td>{r.ward || '-'}</td>
                <td className="max-w-xs truncate">{r.description}</td>
                <td><span className={`badge ${riskColor[r.risk]}`}>{r.risk}</span></td>
                <td><span className={`badge ${statusColor[r.status]}`}>{r.status}</span></td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan="6" className="p-6 text-center text-slate-500">No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
