import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name:'', email:'', password:'', role:'inspector', zone:'' });
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { await register(f); nav('/dashboard'); }
    catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };
  return (
    <div className="min-h-[80vh] grid place-items-center px-4">
      <form onSubmit={submit} className="card p-6 w-full max-w-md space-y-3 fade-in">
        <h1 className="text-2xl font-bold">Create account</h1>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <input className="input" placeholder="Full name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} required />
        <input className="input" placeholder="Email" type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} required />
        <input className="input" placeholder="Password" type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} required />
        <select className="input" value={f.role} onChange={e=>setF({...f,role:e.target.value})}>
          <option value="inspector">Field Inspector</option>
          <option value="officer">Survey Officer</option>
          <option value="admin">Admin</option>
        </select>
        <input className="input" placeholder="Zone (optional)" value={f.zone} onChange={e=>setF({...f,zone:e.target.value})} />
        <button className="btn-primary w-full">Register</button>
        <p className="text-sm text-center text-slate-500">
          Have an account? <Link className="text-brand-600" to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
