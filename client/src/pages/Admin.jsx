import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Admin() {
  const [users, setUsers] = useState([]);
  useEffect(() => { api.get('/users').then(r => setUsers(r.data)).catch(()=>{}); }, []);
  const remove = async (id) => { await api.delete('/users/'+id); setUsers(u => u.filter(x => x._id !== id)); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin · User Management</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800/60 text-left">
            <tr><th className="p-3">Name</th><th>Email</th><th>Role</th><th>Zone</th><th></th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="p-3">{u.name}</td><td>{u.email}</td>
                <td><span className="badge bg-brand-50 text-brand-700">{u.role}</span></td>
                <td>{u.zone || '-'}</td>
                <td><button onClick={()=>remove(u._id)} className="text-red-600 text-xs">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
