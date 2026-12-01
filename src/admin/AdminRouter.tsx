import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import { RequireAuth } from './RequireAuth';
import { AdminLayout } from './layout/AdminLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import HeroBannerEditor from './pages/HeroBannerEditor';
import ResourcePage from './components/ResourcePage';

/** Everything under /admin. Deliberately outside PublicLayout — its own shell, its own auth gate, no site Header/Footer. */
export function AdminRouter() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="hero-banner" element={<HeroBannerEditor />} />
          <Route path=":resourceKey" element={<ResourcePage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
