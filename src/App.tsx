/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BrandHome from './pages/BrandHome';
import CreatorNetwork from './pages/CreatorNetwork';
import BrandApplication from './pages/BrandApplication';
import WelcomeModal from './components/WelcomeModal';

import Chatbot from './components/Chatbot';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { UserProvider, useUser } from './contexts/UserContext';
import EntryGate from './components/EntryGate';

import FloatingInstagram from './components/FloatingInstagram';

function ThemeEnforcer() {
  const { pathname } = useLocation();
  const { setTheme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Dark mode enforced by default context
  }, [pathname]);

  return null;
}

function MainApp() {
  const { userType } = useUser();

  return (
    <Router>
      <ThemeEnforcer />
      <WelcomeModal />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={userType === 'brand' ? <BrandHome /> : <Home />} />
          <Route path="/creator-network" element={<CreatorNetwork />} />
          <Route path="/brand-application" element={<BrandApplication />} />
        </Routes>
        <Footer />
        <Chatbot />
        <FloatingInstagram />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <EntryGate>
          <MainApp />
        </EntryGate>
      </UserProvider>
    </ThemeProvider>
  );
}
