import React from 'react';
import { motion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { navigationItems } from '../../data/navigation';
import { mockProfile } from '../../data/profile';

export const Header = () => {
  const handleNavClick = (e, target) => {
    e.preventDefault();

    // 1. Intro / Top
    if (target === '#intro') {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.2, offset: 0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // 2. About Perspective (Scrolls directly to settled About section)
    if (target === '#about') {
      const trigger = ScrollTrigger.getById('intro-about-trigger');
      const targetScroll = trigger ? trigger.end : 1400;
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScroll, { duration: 1.0, offset: 0 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
      return;
    }

    // 3. All other sections (Always scrolls to the very first pixel of the section)
    const element = document.querySelector(target);
    if (element) {
      const allTriggers = ScrollTrigger.getAll();
      const matchingTrigger = allTriggers.find((t) => t.trigger === element);
      const targetScroll = matchingTrigger ? matchingTrigger.start : element.getBoundingClientRect().top + window.scrollY;

      if (window.__lenis) {
        window.__lenis.scrollTo(targetScroll, { duration: 1.2, offset: 0 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="site-header">
      {/* Pure Human Editorial Name */}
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
          <span className="brand-author-name">{mockProfile.name}</span>
          <span className="brand-slash">/</span>
          <span className="brand-edition">2026</span>
        </a>
      </motion.div>

      {/* Floating Navigation Pill */}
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
