import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { await login(form.email, form.password); nav('/dashboard'); }
    catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  };
  return (
    <div className="min-h-[80vh] grid place-items-center px-4">
      <form onSubmit={submit} className="card p-6 w-full max-w-md space-y-3 fade-in">
        <h1 className="text-2xl font-bold">Officer Login</h1>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <input className="input" placeholder="Email" type="email"
          value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        <input className="input" placeholder="Password" type="password"
          value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        <button className="btn-primary w-full">Sign in</button>
        <p className="text-sm text-center text-slate-500">
          No account? <Link className="text-brand-600" to="/register">Register</Link>
        </p>
        <p className="text-xs text-slate-400 text-center">Demo: admin@mcd.gov.in / admin123</p>
      </form>
    </div>
  );
}
