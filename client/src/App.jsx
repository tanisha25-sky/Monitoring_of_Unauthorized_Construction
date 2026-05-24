import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import LiveMonitor from './pages/LiveMonitor';
import Detections from './pages/Detections';
import Reports from './pages/Reports';
import AreaMap from './pages/AreaMap';
import Admin from './pages/Admin';
import CitizenPortal from './pages/CitizenPortal';
import CitizenLogin from './pages/CitizenLogin';
import CitizenRegister from './pages/CitizenRegister';
import ComplaintForm from './pages/ComplaintForm';

function Protected({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-center text-slate-500">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function Shell({ children }) {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar role={user?.role} />
        <main className="flex-1 p-4 md:p-6 fade-in">{children}</main>
      </div>
    </div>
  );
}

export default function App() {
  const loc = useLocation();
  const isPublic = ['/', '/login', '/register'].includes(loc.pathname);

  if (isPublic) {
    return (
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </>
    );
  }

  return (
    <Shell>
      <Routes>
        <Route path="/dashboard"  element={<Protected><Dashboard /></Protected>} />
        <Route path="/upload"     element={<Protected roles={['admin','officer']}><Upload /></Protected>} />
        <Route path="/live"       element={<Protected><LiveMonitor /></Protected>} />
        <Route path="/detections" element={<Protected><Detections /></Protected>} />
        <Route path="/reports"    element={<Protected><Reports /></Protected>} />
        <Route path="/map"        element={<Protected><AreaMap /></Protected>} />
        <Route path="/admin"      element={<Protected roles={['admin']}><Admin /></Protected>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/citizen" element={<CitizenPortal />} />
        <Route path="/citizen/login" element={<CitizenLogin />} />
        <Route path="/citizen/register" element={<CitizenRegister />} />
        <Route path="/complaint" element={<ComplaintForm />} />
      </Routes>
    </Shell>
  );
}
