import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { authenticate, isAuthenticated, logout } from './utils/auth';
import Login from './components/Login';
import MainMenu from './components/MainMenu';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import History from './components/History';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [screen, setScreen] = useState('login');
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (isAuthenticated()) {
      setAuthenticated(true);
      setScreen('menu');
    }
  }, []);

  const handleAuthenticate = (password) => {
    if (authenticate(password)) {
      setAuthenticated(true);
      setScreen('menu');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    logout();
    setAuthenticated(false);
    setScreen('login');
    setFormData(null);
  };

  const handleCreateNew = () => {
    setFormData(null);
    setScreen('form');
  };

  const handleViewHistory = () => {
    setScreen('history');
  };

  const handleFormSubmit = (data) => {
    setFormData(data);
    setScreen('preview');
  };

  const handleViewSavedInvoice = (data) => {
    setFormData(data);
    setScreen('preview');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    type: 'tween',
    ease: 'easeInOut',
    duration: 0.3,
  };

  return (
    <div className="bg-white">
      <AnimatePresence mode="wait">
        {!authenticated ? (
          <motion.div
            key="login"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            <Login onAuthenticate={handleAuthenticate} />
          </motion.div>
        ) : screen === 'menu' ? (
          <motion.div
            key="menu"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            <MainMenu
              onCreateNew={handleCreateNew}
              onViewHistory={handleViewHistory}
              onLogout={handleLogout}
            />
          </motion.div>
        ) : screen === 'form' ? (
          <motion.div
            key="form"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            <InvoiceForm
              onPreview={handleFormSubmit}
              onBack={() => setScreen('menu')}
              initialData={formData}
            />
          </motion.div>
        ) : screen === 'preview' ? (
          <motion.div
            key="preview"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            <InvoicePreview
              data={formData}
              onBack={() => setScreen('form')}
            />
          </motion.div>
        ) : screen === 'history' ? (
          <motion.div
            key="history"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            <History
              onBack={() => setScreen('menu')}
              onView={handleViewSavedInvoice}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
