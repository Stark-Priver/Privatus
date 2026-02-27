/* ============================================
   About Component — Mobile-First
   Bio, avatar placeholder, personal stats.
   ============================================ */
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiGlobe, FiCalendar } from 'react-icons/fi';

const stats = [
  { icon: <FiCalendar />, label: 'Born', value: 'Tanzania' },
  { icon: <FiMapPin />, label: 'Location', value: 'Mbeya, Tanzania' },
  { icon: <FiGlobe />, label: 'Languages', value: 'English (Fluent), Kiswahili (Native)' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section className="about section" id="about" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        About Me
      </motion.h2>

      <div className="about__grid">
        {/* Avatar */}
        <motion.div
          className="about__avatar-wrap"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={1}
        >
          <div className="about__avatar">
            <span className="about__avatar-initials">PC</span>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          className="about__bio"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={2}
        >
          <p>
            I am a Full-Stack Mobile Developer specializing in <strong>Flutter</strong> for
            cross-platform iOS and Android development from a single codebase, delivering
            native-quality performance across both platforms.
          </p>
          <p>
            My backend engineering spans <strong>Go</strong>, <strong>Django</strong>, and{' '}
            <strong>FastAPI</strong>, building robust RESTful APIs and scalable server
            architectures. I integrate <strong>AI and ML models</strong> directly into mobile
            applications, turning data science prototypes into production-grade features.
          </p>
          <p>
            Beyond code, I am the published author of <em>Wandering Soul</em> and a
            multimedia producer working with <strong>After Effects</strong>,{' '}
            <strong>Premiere Pro</strong>, <strong>Audition</strong>, and{' '}
            <strong>Photoshop</strong>. My UI/UX design work is grounded in{' '}
            <strong>Figma</strong> and <strong>Adobe XD</strong>, where I craft interface
            systems before implementing them in code.
          </p>

          {/* Stats */}
          <ul className="about__stats">
            {stats.map((s, i) => (
              <li key={i} className="about__stat">
                <span className="about__stat-icon">{s.icon}</span>
                <span className="about__stat-label">{s.label}:</span>
                <span className="about__stat-value">{s.value}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <style>{`
        /* ---- About Base (Mobile) ---- */
        .about__grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-md);
        }

        /* Avatar Hexagon */
        .about__avatar-wrap {
          flex-shrink: 0;
        }
        .about__avatar {
          width: 200px;
          height: 200px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          background: var(--bg-card);
          border: 2px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .about__avatar-initials {
          font-family: var(--font-display);
          font-size: 3.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #00F5FF, #7B2FFF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Bio */
        .about__bio p {
          color: var(--text-muted);
          margin-bottom: var(--space-xs);
          font-size: var(--text-body);
          line-height: 1.6;
        }
        .about__bio strong {
          color: var(--text-primary);
          font-weight: 500;
        }
        .about__bio em {
          color: var(--accent-cyan);
          font-style: italic;
        }

        /* Stats */
        .about__stats {
          margin-top: var(--space-sm);
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }
        .about__stat {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: var(--text-small);
          color: var(--text-muted);
        }
        .about__stat-icon {
          color: var(--accent-cyan);
          display: flex;
          font-size: 1rem;
        }
        .about__stat-label {
          color: var(--text-dim);
          font-weight: 500;
        }
        .about__stat-value {
          color: var(--text-primary);
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .about__grid {
            flex-direction: row;
            align-items: flex-start;
          }
          .about__avatar-wrap {
            width: 40%;
            display: flex;
            justify-content: center;
          }
          .about__bio {
            width: 60%;
          }
          .about__stats {
            flex-direction: row;
            flex-wrap: wrap;
            gap: var(--space-sm) var(--space-lg);
          }
        }
      `}</style>
    </section>
  );
}
