import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { usePortfolio } from '../../context/PortfolioContext';

export const Header = () => {
  const { profile } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navList = (profile?.navigation && profile.navigation.length) ? profile.navigation : navigationItems;

  // Close mobile menu on escape key or resize
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    // Call the self-contained transition component directly via global
    if (window.__navTransition) {
      window.__navTransition.play(target);
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="site-header">
        <motion.div
          className="brand-pure-wrapper"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#intro"
            className="brand-pure-link"
            onClick={(e) => handleNavClick(e, '#intro')}
          >
            <span className="brand-author-name">{profile?.name || 'Vana Karthik'}</span>
            <span className="brand-slash">/</span>
            <span className="brand-edition">{profile?.brandYear || '2026'}</span>
          </a>
        </motion.div>

        {/* Desktop Nav Pill (> 900px) */}
        <motion.nav
          className="nav-pill desktop-nav-pill"
          initial={{ opacity: 0, y: -10, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {navList.map((item) => (
            <a
              key={item.index || item.target}
              href={item.target}
              className="nav-link"
              onClick={(e) => handleNavClick(e, item.target)}
            >
              {item.label}
            </a>
          ))}
        </motion.nav>

        {/* Mobile Menu Trigger Button (<= 900px) */}
        <motion.button
          type="button"
          className="mobile-nav-toggle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </header>

      {/* Right-Side Slide-In Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.aside
            className="mobile-nav-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="mobile-drawer-header">
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-nav-links-list">
              {navList.map((item, i) => (
                <motion.a
                  key={item.index || item.target}
                  href={item.target}
                  className="mobile-nav-item"
                  onClick={(e) => handleNavClick(e, item.target)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="mobile-nav-text">{item.label}</span>
                </motion.a>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <span className="caption-text">{profile?.availability || 'Available for Software & Systems Roles'}</span>
              <span className="caption-text" style={{ fontFamily: 'var(--font-mono)' }}>
                {profile?.location ? profile.location.split(',')[0].trim() : 'NIT Raipur'} // {profile?.brandYear || '2026'}
              </span>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
