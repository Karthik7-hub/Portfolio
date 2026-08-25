import React from 'react';
import { motion } from 'motion/react';
import { navigationItems } from '../../data/navigation';
import { usePortfolio } from '../../context/PortfolioContext';

export const Header = () => {
  const { profile } = usePortfolio();

  const handleNavClick = (e, target) => {
    e.preventDefault();
    // Call the self-contained transition component directly via global
    if (window.__navTransition) {
      window.__navTransition.play(target);
    }
  };

  return (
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
          <span className="brand-edition">2026</span>
        </a>
      </motion.div>

      <motion.nav
        className="nav-pill"
        initial={{ opacity: 0, y: -10, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {navigationItems.map((item) => (
          <a
            key={item.index}
            href={item.target}
            className="nav-link"
            onClick={(e) => handleNavClick(e, item.target)}
          >
            {item.label}
          </a>
        ))}
      </motion.nav>
    </header>
  );
};
