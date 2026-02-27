/* ============================================
   Hero Component — Mobile-First
   Full-viewport hero with typewriter subtitle,
   particle background, and conditional Three.js.
   ============================================ */
import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Link } from 'react-scroll';
import { HiArrowDown } from 'react-icons/hi';

/* Lazy-load Three.js scene for desktop only */
const ThreeScene = lazy(() => import('./HeroThreeScene'));

/* Typewriter subtitles */
const subtitles = [
  'Full-Stack Mobile Developer',
  'Flutter Cross-Platform Specialist',
  'AI & ML Integration Engineer',
  'UI/UX Designer — Figma & Adobe XD',
  'Multimedia Producer — After Effects & Premiere',
];

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);

  /* Typewriter state */
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  /* Detect screen size */
  useEffect(() => {
    const check = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* Typewriter effect */
  useEffect(() => {
    const fullText = subtitles[currentIndex];
    let timeout;

    if (!isDeleting && displayText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % subtitles.length);
      }, 0);
    } else {
      const speed = isDeleting ? 30 : 60;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? fullText.substring(0, displayText.length - 1)
            : fullText.substring(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex]);

  return (
    <section className="hero" id="hero">
      {/* Three.js Canvas — Desktop Only */}
      {isDesktop && (
        <Suspense fallback={null}>
          <ThreeScene />
        </Suspense>
      )}

      {/* Content */}
      <div className="hero__content">
        <motion.div
          className="hero__avatar"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}profileimage.png`}
            alt="Privatus Patrick Cosmas"
            className="hero__avatar-img"
          />
        </motion.div>

        <motion.p
          className="hero__greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Hello, I am
        </motion.p>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="hero__name-line">PRIVATUS</span>
          <span className="hero__name-line">COSMAS</span>
        </motion.h1>

        <motion.div
          className="hero__subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <span className="hero__typewriter">
            {displayText}
            <span className="hero__cursor">|</span>
          </span>
        </motion.div>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link to="projects" smooth duration={600} offset={-64}>
            <button className="hero__btn hero__btn--primary">View My Work</button>
          </Link>
          <a href={`${import.meta.env.BASE_URL}Privatus_Cosmas_CV.pdf`} download>
            <button className="hero__btn hero__btn--secondary">Download CV</button>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero__scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Link to="about" smooth duration={600} offset={-64}>
            <HiArrowDown className="hero__scroll-arrow" />
          </Link>
        </motion.div>
      </div>

      <style>{`
        /* ---- Hero Base (Mobile) ---- */
        .hero {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding-top: var(--navbar-height);
        }

        .hero__content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: var(--space-lg) var(--space-sm);
          width: 100%;
          max-width: 900px;
        }

        .hero__avatar {
          margin-bottom: var(--space-sm);
          display: flex;
          justify-content: center;
        }
        .hero__avatar-img {
          width: 110px;
          height: 110px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid transparent;
          background: linear-gradient(var(--bg-primary), var(--bg-primary)) padding-box,
                      linear-gradient(135deg, #00F5FF, #7B2FFF) border-box;
          box-shadow: 0 0 20px rgba(0, 245, 255, 0.15), 0 0 40px rgba(123, 47, 255, 0.08);
        }

        .hero__greeting {
          font-family: var(--font-mono);
          font-size: var(--text-small);
          color: var(--accent-cyan);
          margin-bottom: var(--space-sm);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .hero__name {
          font-family: 'Poppins', sans-serif;
          font-size: var(--text-hero);
          font-weight: 900;
          line-height: 0.95;
          margin-bottom: var(--space-md);
        }
        .hero__name-line {
          display: block;
          background: linear-gradient(135deg, #00F5FF, #7B2FFF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero__subtitle {
          font-family: var(--font-heading);
          font-size: var(--text-h2);
          color: var(--text-muted);
          min-height: 2.4em;
          margin-bottom: var(--space-md);
        }
        .hero__typewriter {
          display: inline;
        }
        .hero__cursor {
          color: var(--accent-cyan);
          animation: blink 0.8s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }

        /* CTA Buttons — stacked on mobile */
        .hero__cta {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          width: 100%;
        }
        .hero__btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: var(--text-body);
          font-weight: 500;
          padding: 0.875rem 2rem;
          border-radius: 4px;
          min-height: 48px;
          width: 100%;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hero__btn:active {
          transform: scale(0.97);
        }
        .hero__btn--primary {
          background: var(--accent-cyan);
          color: var(--bg-primary);
        }
        .hero__btn--secondary {
          background: transparent;
          color: var(--accent-cyan);
          border: 1px solid var(--accent-cyan);
        }

        /* Scroll Indicator */
        .hero__scroll-indicator {
          margin-top: var(--space-lg);
        }
        .hero__scroll-arrow {
          font-size: 1.5rem;
          color: var(--text-dim);
          animation: float 2s ease-in-out infinite;
          cursor: pointer;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .hero__cta {
            flex-direction: row;
            justify-content: center;
          }
          .hero__btn {
            width: auto;
            padding: 0.875rem 2.5rem;
          }
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .hero__content {
            text-align: left;
            max-width: 1280px;
            padding: var(--space-2xl) 4rem;
          }
          .hero__avatar {
            justify-content: flex-start;
          }
          .hero__avatar-img {
            width: 130px;
            height: 130px;
          }
          .hero__cta {
            justify-content: flex-start;
          }
          .hero__scroll-indicator {
            text-align: left;
          }
          .hero__btn--primary:hover {
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);
          }
          .hero__btn--secondary:hover {
            background: rgba(0, 245, 255, 0.08);
          }
        }
      `}</style>
    </section>
  );
}
