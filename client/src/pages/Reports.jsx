import { useEffect, useState } from 'react';
import api from '../utils/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Reports() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/reports').then(r => setRows(r.data)).catch(()=>{}); }, []);

  const download = () => {
    const doc = new jsPDF();
    doc.setFontSize(16); doc.text('MCD - Unauthorized Construction Report', 14, 16);
    doc.setFontSize(10); doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 22);
    autoTable(doc, {
      startY: 28,
      head: [['Zone','Ward','Description','Risk','Status','Date']],
      body: rows.map(r => [r.zone||'-', r.ward||'-', (r.description||'').slice(0,60), r.risk, r.status, new Date(r.createdAt).toLocaleDateString()]),
      styles: { fontSize: 8 }, headStyles: { fillColor: [30,111,224] },
    });
    doc.save(`mcd-report-${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports & Analytics</h1>
        <button onClick={download} className="btn-primary">⬇️ Download PDF</button>
      </div>
      <div className="card p-4">
        <p className="text-sm text-slate-500">Total reports: <b>{rows.length}</b></p>
        <ul className="mt-3 space-y-2 max-h-[60vh] overflow-auto">
          {rows.map(r => (
            <li key={r._id} className="border-b border-slate-100 dark:border-slate-800 pb-2">
              <div className="flex justify-between text-sm">
                <span><b>{r.zone}</b> · {r.ward}</span>
                <span className="text-slate-500">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{r.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
