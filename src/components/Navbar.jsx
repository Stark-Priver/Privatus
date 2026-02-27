/* ============================================
   Navbar Component — Mobile-First
   Fixed navigation with hamburger drawer on mobile,
   inline links on tablet+.
   ============================================ */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import Logo from './Logo';

const navLinks = [
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'experience', label: 'Experience' },
  { to: 'projects', label: 'Projects' },
  { to: 'education', label: 'Education' },
  { to: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  return (
    <nav className="navbar" data-scrolled={scrolled} aria-label="Main navigation">
      <div className="navbar__inner">
        {/* Logo / Name */}
        <Link
          to="hero"
          smooth
          duration={600}
          className="navbar__logo"
          tabIndex={0}
          aria-label="Scroll to top"
        >
          <Logo size={34} />
          <span className="navbar__logo-text">PC<span className="navbar__logo-dot">.</span></span>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={600}
                offset={-64}
                spy
                activeClass="navbar__link--active"
                className="navbar__link"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger Button — Mobile */}
        <button
          className="navbar__hamburger"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
        >
          <HiMenuAlt3 size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="navbar__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            {/* Drawer Panel */}
            <motion.div
              className="navbar__drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <button
                className="navbar__drawer-close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <HiX size={28} />
              </button>
              <ul className="navbar__drawer-links">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      to={link.to}
                      smooth
                      duration={600}
                      offset={-64}
                      className="navbar__drawer-link"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        /* ---- Navbar Base (Mobile) ---- */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--navbar-height);
          z-index: 1000;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--glass-border);
          transition: box-shadow 0.3s ease;
        }
        .navbar[data-scrolled='true'] {
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          padding: 0 var(--space-sm);
          max-width: 1280px;
          margin: 0 auto;
        }

        /* Logo */
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 600;
          color: var(--text-primary);
          cursor: pointer;
          letter-spacing: 0.5px;
        }
        .navbar__logo .logo-svg {
          flex-shrink: 0;
        }
        .navbar__logo-text {
          line-height: 1;
        }
        .navbar__logo-dot {
          color: var(--accent-cyan);
        }

        /* Desktop Links — hidden on mobile */
        .navbar__links {
          display: none;
          gap: var(--space-md);
        }
        .navbar__link {
          font-family: var(--font-heading);
          font-size: var(--text-small);
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem 0;
          position: relative;
          transition: color 0.2s ease;
        }
        .navbar__link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-cyan);
          transition: width 0.25s ease;
        }
        .navbar__link:hover,
        .navbar__link--active {
          color: var(--accent-cyan);
        }
        .navbar__link:hover::after,
        .navbar__link--active::after {
          width: 100%;
        }

        /* Hamburger — visible on mobile */
        .navbar__hamburger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          color: var(--text-primary);
        }

        /* Drawer Backdrop */
        .navbar__backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 1001;
        }

        /* Drawer Panel */
        .navbar__drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 280px;
          max-width: 80vw;
          height: 100%;
          background: var(--bg-secondary);
          z-index: 1002;
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
        }
        .navbar__drawer-close {
          align-self: flex-end;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }
        .navbar__drawer-links {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }
        .navbar__drawer-link {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--text-muted);
          padding: 0.75rem 0;
          min-height: 48px;
          display: flex;
          align-items: center;
          cursor: pointer;
          transition: color 0.2s ease;
          border-bottom: 1px solid var(--glass-border);
        }
        .navbar__drawer-link:hover {
          color: var(--accent-cyan);
        }

        /* ---- Tablet+ (768px) ---- */
        @media (min-width: 768px) {
          .navbar__links {
            display: flex;
          }
          .navbar__hamburger {
            display: none;
          }
          .navbar__inner {
            padding: 0 var(--space-lg);
          }
        }
      `}</style>
    </nav>
  );
}
