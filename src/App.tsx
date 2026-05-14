import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './components/landing/LandingPage';
import AdminDashboard from './components/dashboard/AdminDashboard';
import UserDashboard from './components/user/UserDashboard';
import LoginPage from './components/auth/LoginPage';

type Page = 'landing' | 'admin' | 'user' | 'login';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNavigate = (page: Page) => {
    if (page === 'admin' && !isAuthenticated) {
      setCurrentPage('login');
    } else {
      setCurrentPage(page);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('admin');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminDashboard onNavigate={handleNavigate} />;
      case 'user':
        return <UserDashboard onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={(page) => page === 'admin' ? handleLoginSuccess() : handleNavigate(page)} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
