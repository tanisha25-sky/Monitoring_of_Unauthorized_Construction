import { useEffect, useState } from 'react';
import api from '../utils/api';
import { ZoneBar, TrendLine, RiskDoughnut } from '../components/Charts';

const Stat = ({ label, value, color = 'text-brand-600' }) => (
  <div className="card p-5">
    <div className="text-sm text-slate-500">{label}</div>
    <div className={`text-3xl font-bold mt-1 ${color}`}>{value}</div>
  </div>
);
<div className="grid grid-cols-3 gap-6 mt-10">
  <img src="/images/images.jpg" className="rounded-xl shadow-lg" />
  <img src="/images/img6.jpg" className="rounded-xl shadow-lg" />
  <img src="/images/img5.jpg" className="rounded-xl shadow-lg" />
</div>
export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, open: 0, high: 0, byZone: [] });
  const [reports, setReports] = useState([]);
  useEffect(() => {
    api.get('/reports/stats/summary').then(r => setStats(r.data)).catch(()=>{});
    api.get('/reports').then(r => setReports(r.data)).catch(()=>{});
  }, []);
  const riskCounts = reports.reduce((a, r) => ({ ...a, [r.risk]: (a[r.risk]||0)+1 }), {low:0,medium:0,high:0});
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total Reports"  value={stats.total} />
        <Stat label="Open Cases"     value={stats.open}  color="text-amber-600" />
        <Stat label="High Risk"      value={stats.high}  color="text-red-600" />
        <Stat label="Zones Covered"  value={stats.byZone.length} color="text-emerald-600" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-4"><h3 className="font-semibold mb-2">Ward-wise Cases</h3><ZoneBar data={stats.byZone} /></div>
        <div className="card p-4"><h3 className="font-semibold mb-2">Monthly Trends</h3><TrendLine /></div>
        <div className="card p-4"><h3 className="font-semibold mb-2">By Risk</h3><RiskDoughnut counts={riskCounts} /></div>
      </div>
    </div>
  );
}
