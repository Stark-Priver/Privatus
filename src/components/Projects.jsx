/* ============================================
   Projects Component — Mobile-First
   Card grid with glassmorphism, tech badges,
   react-tilt on desktop, disabled on touch.
   ============================================ */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { Tilt } from 'react-tilt';
import { SiFlutter } from 'react-icons/si';
import { FiExternalLink } from 'react-icons/fi';
import { HiOutlineDeviceMobile } from 'react-icons/hi';

const projects = [
  {
    title: 'Cross-Platform E-Commerce App',
    stack: ['Flutter', 'FastAPI', 'PostgreSQL'],
    description:
      'Full-featured shopping app with product catalog, cart, real-time order tracking, user authentication, and push notifications. Built in Flutter for seamless iOS & Android deployment from a single codebase.',
    flutter: true,
    link: '#',
  },
  {
    title: 'AI-Integrated Mobile Application',
    stack: ['Flutter', 'Python', 'ML Model', 'FastAPI'],
    description:
      'Flutter app with embedded ML inference for real-time predictions. Python model served via FastAPI endpoint, consumed by Flutter frontend with clean async architecture.',
    flutter: true,
    link: '#',
  },
  {
    title: 'Field Management System',
    stack: ['React Native', 'Go', 'SQLite'],
    description:
      'Offline-first React Native app for field operations with background sync, GPS tracking, and Go-powered API for high-performance data handling.',
    flutter: false,
    link: '#',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12 },
  }),
};

function ProjectCard({ project, index, inView, isTiltEnabled }) {
  const cardContent = (
    <motion.div
      className="projects__card"
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
    >
      {/* Flutter Icon Badge */}
      {project.flutter && (
        <div className="projects__flutter-badge">
          <SiFlutter />
        </div>
      )}
      {!project.flutter && (
        <div className="projects__mobile-badge">
          <HiOutlineDeviceMobile />
        </div>
      )}

      <h3 className="projects__card-title">{project.title}</h3>

      <div className="projects__stack">
        {project.stack.map((tech) => (
          <span key={tech} className="projects__badge">
            {tech}
          </span>
        ))}
      </div>

      <p className="projects__card-desc">{project.description}</p>

      <a
        href={project.link}
        className="projects__card-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Project <FiExternalLink style={{ marginLeft: '0.35rem' }} />
      </a>
    </motion.div>
  );

  if (isTiltEnabled) {
    return (
      <Tilt options={{ max: 12, scale: 1.02, speed: 400 }} style={{ height: '100%' }}>
        {cardContent}
      </Tilt>
    );
  }

  return cardContent;
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isTiltEnabled, setIsTiltEnabled] = useState(false);

  useEffect(() => {
    const check = () => setIsTiltEnabled(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section className="projects section" id="projects" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        Projects
      </motion.h2>

      <div className="projects__grid">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.title}
            project={p}
            index={i}
            inView={inView}
            isTiltEnabled={isTiltEnabled}
          />
        ))}
      </div>

      <style>{`
        /* ---- Projects Base (Mobile) ---- */
        .projects__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }

        .projects__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          height: 100%;
        }
        .projects__card:hover {
          border-color: var(--card-hover-border);
          box-shadow: 0 2px 12px rgba(0, 245, 255, 0.06);
        }

        /* Flutter / Mobile Badge */
        .projects__flutter-badge,
        .projects__mobile-badge {
          font-size: 1.1rem;
          color: var(--accent-cyan);
          display: flex;
        }
        .projects__flutter-badge {
          color: var(--flutter-gold);
        }

        .projects__card-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: 0.2px;
        }

        /* Stack Badges */
        .projects__stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }
        .projects__badge {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          background: var(--bg-secondary);
          color: var(--text-muted);
          padding: 0.2rem 0.5rem;
          border-radius: 3px;
          border: 1px solid var(--glass-border);
          letter-spacing: 0.3px;
        }

        .projects__card-desc {
          font-size: 0.72rem;
          color: var(--text-muted);
          line-height: 1.55;
          flex: 1;
        }

        .projects__card-link {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--bg-primary);
          background: var(--accent-cyan);
          padding: 0.5rem 1rem;
          border-radius: 4px;
          min-height: 36px;
          justify-content: center;
          transition: box-shadow 0.2s ease;
          width: 100%;
          text-align: center;
        }
        .projects__card-link:active {
          transform: scale(0.97);
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .projects__grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .projects__card-link {
            width: auto;
            align-self: flex-start;
          }
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .projects__grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .projects__card-link:hover {
            box-shadow: 0 0 12px rgba(0, 245, 255, 0.2);
          }
        }
      `}</style>
    </section>
  );
}
