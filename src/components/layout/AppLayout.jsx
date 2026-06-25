import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import TopNavigation from './TopNavigation.jsx';

function AppLayout({ activePage, children, currentPage, navItems, onPageChange }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('octopus-theme') ?? 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('octopus-theme', theme);
  }, [theme]);

  const handleDefaultView = () => {
    window.dispatchEvent(new CustomEvent('octopus:reset-view'));
  };

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="global-toolbar">
          <TopNavigation
            activePage={activePage}
            navItems={navItems}
            onPageChange={onPageChange}
          />

          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            onClick={() =>
              setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
            }
          >
            {theme === 'dark' ? (
              <Sun size={19} aria-hidden="true" />
            ) : (
              <Moon size={19} aria-hidden="true" />
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            className="page-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <header className="topbar">
              <div>
                <h1>{currentPage.label}</h1>
              </div>
              <div className="topbar-actions">
                <button className="secondary-button" type="button">
                  Edit
                </button>
                <button
                  className="primary-button"
                  type="button"
                  onClick={handleDefaultView}
                >
                  Default view
                </button>
              </div>
            </header>

            {children}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}

export default AppLayout;
