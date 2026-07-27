import React from 'react';import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Outlet,
  Navigate
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import GlobalSearch from './pages/GlobalSearch';
import PropertyDetail from './pages/PropertyDetail';
import Blog from './pages/Blog';
import BlogDetail from './components/BlogDetail';
import Agents from './pages/Agents';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import ClientPortal from './pages/ClientPortal';
import LeadCapture from './components/LeadCapture';
import { BrandingProvider } from './BrandingContext';
import ComingSoon from "./pages/ComingSoon";
import { AuthProvider } from './AuthContext';
import PermissionGuard from './PermissionGuard';
import { LanguageProvider } from './contexts/LanguageContext';
import { DataProvider } from './contexts/DataContext';
import LegalPageRenderer from './pages/LegalPageRenderer';
import SeoSchedulerBootstrap from "./seo-manager/SeoSchedulerBootstrap";
import { useGoogleAnalytics } from "./seo-manager/hooks/useGoogleAnalytics";


const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout: React.FC = () => (
  <>
    <Navbar />
    <main className="flex-grow pt-[104px] sm:pt-[112px]">
      <Outlet />
    </main>
    <LeadCapture />
    <Footer />
  </>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <Routes>

      {/* Admin outside layout */}
    <Route path="/admin" element={<Admin />} />

      {/* Everything else INSIDE Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Search />} />
        <Route path="/search" element={<GlobalSearch />} />
        <Route path="/property/:slug" element={<PropertyDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/client-login" element={<ClientPortal />} />
       
        {/* ⭐ LEGAL DYNAMIC ROUTE */}
        <Route path="/:type" element={<LegalPageRenderer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>

    </Routes>
  );
};

const App: React.FC = () => {
  const maintenanceMode =
    localStorage.getItem("ashray_maintenance_mode") === "true";

  return (
     <AuthProvider>
      <LanguageProvider>
       <DataProvider>
        <SeoSchedulerBootstrap />
          <BrandingProvider>
            <GaTracker />
            <Router>
              <ScrollToTop />
              <div className="flex flex-col min-h-screen">

                {maintenanceMode ? (
                  <ComingSoon />
                ) : (
                  <AnimatedRoutes />
                )}

              </div>
            </Router>
          </BrandingProvider>
       </DataProvider>
      </LanguageProvider>
    </AuthProvider>
  );
};

const GaTracker: React.FC = () => {
  useGoogleAnalytics();
  return null;
};

export default App;