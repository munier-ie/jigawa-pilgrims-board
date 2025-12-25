import React from 'react';
import { Route, Routes, useLocation, BrowserRouter } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLayoutEffect } from 'react';
import { Toaster } from 'sonner';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Management from './pages/Management';
import FlightTracker from './pages/FlightTracker';
import News from './pages/News';
import HajjGuide from './pages/HajjGuide';
import Contact from './pages/Contact';
import Portal from './pages/Portal';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminPilgrims from './pages/admin/Pilgrims';
import AdminFlights from './pages/admin/Flights';
import AdminManagement from './pages/admin/Management';
import AdminPayments from './pages/admin/Payments';
import AdminSettings from './pages/admin/Settings';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Scroll to top on route change
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className={`min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-white ${isAdminRoute ? '' : 'font-display'}`}>
      {!isAdminRoute && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/management" element={<Management />} />
          <Route path="/tracker" element={<FlightTracker />} />
          <Route path="/news" element={<News />} />
          <Route path="/guide" element={<HajjGuide />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portal" element={<Portal />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} /> {/* Default to Dashboard */}
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="pilgrims" element={<AdminPilgrims />} />
            <Route path="flights" element={<AdminFlights />} />
            <Route path="management" element={<AdminManagement />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="settings" element={<AdminSettings />} />
            {/* Fallback for admin sub-routes */}
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* 404 Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      {!isAdminRoute && <Footer />}
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}