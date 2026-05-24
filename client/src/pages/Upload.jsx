import { useState } from 'react';
import api from '../utils/api';

export default function Upload() {
  const [f, setF] = useState({ title:'', zone:'', ward:'', lat:'', lng:'' });
  const [files, setFiles] = useState({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg('');
    const fd = new FormData();
    Object.entries(f).forEach(([k,v]) => fd.append(k, v));
    if (files.previousImage) fd.append('previousImage', files.previousImage);
    if (files.currentImage)  fd.append('currentImage',  files.currentImage);
    if (files.video)         fd.append('video',         files.video);
    try {
      const { data } = await api.post('/surveys', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg(`Survey created · AI score: ${data.aiScore ?? 'n/a'} · status: ${data.status}`);
    } catch (e) { setMsg(e.response?.data?.message || 'Upload failed'); }
    finally { setBusy(false); }
  };

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Drone Survey Upload</h1>
      <form onSubmit={submit} className="card p-5 space-y-3">
        <input className="input" placeholder="Title" value={f.title} onChange={e=>setF({...f,title:e.target.value})} required />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Zone" value={f.zone} onChange={e=>setF({...f,zone:e.target.value})} />
          <input className="input" placeholder="Ward" value={f.ward} onChange={e=>setF({...f,ward:e.target.value})} />
          <input className="input" placeholder="Latitude"  value={f.lat} onChange={e=>setF({...f,lat:e.target.value})} />
          <input className="input" placeholder="Longitude" value={f.lng} onChange={e=>setF({...f,lng:e.target.value})} />
        </div>
        <label className="block text-sm">Previous Image
          <input type="file" accept="image/*" className="block mt-1" onChange={e=>setFiles(s=>({...s,previousImage:e.target.files[0]}))} />
        </label>
        <label className="block text-sm">Current Image
          <input type="file" accept="image/*" className="block mt-1" onChange={e=>setFiles(s=>({...s,currentImage:e.target.files[0]}))} />
        </label>
        <label className="block text-sm">Drone Video (optional)
          <input type="file" accept="video/*" className="block mt-1" onChange={e=>setFiles(s=>({...s,video:e.target.files[0]}))} />
        </label>
        <button disabled={busy} className="btn-primary">{busy ? 'Uploading…' : 'Submit & Analyze'}</button>
        {msg && <p className="text-sm text-slate-600 dark:text-slate-300">{msg}</p>}
      </form>
    </div>
  );
}
