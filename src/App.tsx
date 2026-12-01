import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Board from './pages/Board';
import ManagementTeam from './pages/ManagementTeam';
import ServiceProviders from './pages/ServiceProviders';
import DistrictRepresentatives from './pages/DistrictRepresentatives';
import PastTrustees from './pages/PastTrustees';
import NewsPage from './pages/News';
import NewsDetail from './pages/NewsDetail';
import AnnualReports from './pages/AnnualReports';
import MemberEngagementReportsPage from './pages/MemberEngagementReports';
import Tools from './pages/Tools';
import Forms from './pages/Forms';
import FactSheets from './pages/FactSheets';
import Contact from './pages/Contact';

// Code-split: the admin CRUD engine (forms, list views, auth) is dead weight
// for the ~99% of visitors who are public site users, not GESOPS staff.
const AdminRouter = lazy(() => import('./admin/AdminRouter').then((m) => ({ default: m.AdminRouter })));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/board" element={<Board />} />
          <Route path="/management-team" element={<ManagementTeam />} />
          <Route path="/service-providers" element={<ServiceProviders />} />
          <Route path="/district-representatives" element={<DistrictRepresentatives />} />
          <Route path="/past-trustees" element={<PastTrustees />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsDetail />} />
          <Route path="/annual-reports" element={<AnnualReports />} />
          <Route path="/member-engagement-reports" element={<MemberEngagementReportsPage />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/forms" element={<Forms />} />
          <Route path="/fact-sheets" element={<FactSheets />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="flex min-h-dvh items-center justify-center text-sm text-gray-500">Loading…</div>}>
              <AdminRouter />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
