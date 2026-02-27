/* ============================================
   Footer Component — Mobile-First
   Tagline, social links, copyright.
   ============================================ */
import { FiGithub, FiMail, FiPhone } from 'react-icons/fi';
import Logo from './Logo';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Name */}
        <div className="footer__brand">
          <div className="footer__brand-row">
            <Logo size={30} />
            <span className="footer__name">Privatus Cosmas</span>
          </div>
          <span className="footer__tagline">
            Crafting mobile experiences, one pixel at a time.
          </span>
        </div>

        {/* Social Links */}
        <div className="footer__links">
          <a
            href="https://github.com/Stark-Priver"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>
          <a
            href="mailto:privertuscosmas@gmail.com"
            className="footer__link"
            aria-label="Send email"
          >
            <FiMail />
          </a>
          <a
            href="tel:+255752747681"
            className="footer__link"
            aria-label="Phone call"
          >
            <FiPhone />
          </a>
        </div>

        {/* Copyright */}
        <p className="footer__copy">
          &copy; {currentYear} Privatus Cosmas. All rights reserved.
        </p>
      </div>

      <style>{`
        /* ---- Footer Base (Mobile) ---- */
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--glass-border);
          padding: var(--space-md) var(--space-sm);
        }
        .footer__inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: var(--space-sm);
        }

        .footer__brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }
        .footer__brand-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer__name {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .footer__tagline {
          font-size: var(--text-small);
          color: var(--text-dim);
          font-style: italic;
        }

        .footer__links {
          display: flex;
          gap: var(--space-sm);
        }
        .footer__link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          font-size: 1.1rem;
          color: var(--text-muted);
          border: 1px solid var(--glass-border);
          border-radius: 50%;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .footer__link:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
        }

        .footer__copy {
          font-size: var(--text-small);
          color: var(--text-dim);
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .footer__inner {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
          .footer__brand {
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
