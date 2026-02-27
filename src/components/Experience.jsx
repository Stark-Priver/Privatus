/* ============================================
   Experience Component — Mobile-First
   Left-aligned timeline on mobile,
   centered alternating timeline on desktop.
   ============================================ */
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { FiBriefcase } from 'react-icons/fi';

const experiences = [
  {
    company: 'SANDC',
    role: 'Mobile Application Developer (Industrial Training)',
    location: 'Mbeya',
    period: '2024 – 2025',
    bullets: [
      'Developed cross-platform mobile applications using Flutter and React Native',
      'Built and maintained backend APIs using Go, Django, and FastAPI',
      'Designed and managed relational databases — PostgreSQL and SQLite',
      'Integrated AI/ML models into mobile and web applications',
      'Produced UI/UX designs and multimedia assets for client products',
      'Contributed to code reviews, sprint planning, and technical documentation',
    ],
  },
  {
    company: 'PRITECH VIOR',
    role: 'Self-Directed Developer & ML Engineer',
    location: 'Mbeya',
    period: 'Aug 2024 – Present',
    bullets: [
      'Built and deployed full-stack mobile applications from concept to app store',
      'Developed and trained ML models in Python integrated into production apps',
      'Authored technical documentation and open-source projects on GitHub',
      'Designed complete UI systems in Adobe tools, implemented in Flutter and React Native',
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

function TimelineCard({ exp, index, inView }) {
  return (
    <motion.div
      className={`exp__item ${index % 2 === 0 ? 'exp__item--left' : 'exp__item--right'}`}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
    >
      {/* Node on the timeline */}
      <div className="exp__node" />

      <div className="exp__card">
        <div className="exp__card-header">
          <FiBriefcase className="exp__card-icon" />
          <div>
            <h3 className="exp__card-company">{exp.company}</h3>
            <p className="exp__card-role">{exp.role}</p>
          </div>
        </div>
        <p className="exp__card-meta">
          {exp.location} &middot; {exp.period}
        </p>
        <ul className="exp__card-bullets">
          {exp.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="exp section" id="experience" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        Experience
      </motion.h2>

      <div className="exp__timeline">
        <div className="exp__line" />
        {experiences.map((exp, i) => (
          <TimelineCard key={exp.company} exp={exp} index={i} inView={inView} />
        ))}
      </div>

      <style>{`
        /* ---- Experience Base (Mobile) ---- */
        .exp__timeline {
          position: relative;
          padding-left: 2rem;
        }

        /* Vertical line — left edge */
        .exp__line {
          position: absolute;
          left: 6px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--glass-border);
        }

        /* Timeline item */
        .exp__item {
          position: relative;
          margin-bottom: var(--space-md);
        }

        /* Node */
        .exp__node {
          position: absolute;
          left: -2rem;
          top: 1.5rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent-cyan);
          transform: translateX(1px);
        }

        /* Card */
        .exp__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: var(--space-md);
          transition: border-color 0.3s ease;
        }
        .exp__card:hover {
          border-color: var(--card-hover-border);
        }

        .exp__card-header {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }
        .exp__card-icon {
          color: var(--accent-cyan);
          font-size: 1.2rem;
          margin-top: 0.15rem;
          flex-shrink: 0;
        }
        .exp__card-company {
          font-family: var(--font-heading);
          font-size: var(--text-h2);
          font-weight: 600;
          color: var(--text-primary);
        }
        .exp__card-role {
          font-size: var(--text-small);
          color: var(--text-muted);
        }
        .exp__card-meta {
          font-family: var(--font-mono);
          font-size: var(--text-mono);
          color: var(--text-dim);
          margin-bottom: var(--space-xs);
        }
        .exp__card-bullets {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .exp__card-bullets li {
          font-size: var(--text-body);
          color: var(--text-muted);
          padding-left: 1rem;
          position: relative;
          line-height: 1.6;
        }
        .exp__card-bullets li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.65em;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent-cyan);
        }

        /* ---- Desktop (1024px) — Centered alternating ---- */
        @media (min-width: 1024px) {
          .exp__timeline {
            padding-left: 0;
            max-width: 900px;
            margin: 0 auto;
          }

          .exp__line {
            left: 50%;
            transform: translateX(-50%);
          }

          .exp__item {
            width: 48%;
          }

          .exp__item--left {
            margin-left: 0;
            margin-right: auto;
            text-align: right;
          }
          .exp__item--left .exp__node {
            left: auto;
            right: -2.5rem;
            transform: translateX(50%);
          }
          .exp__item--left .exp__card-header {
            flex-direction: row-reverse;
            text-align: right;
          }
          .exp__item--left .exp__card-bullets li {
            text-align: left;
          }

          .exp__item--right {
            margin-left: auto;
            margin-right: 0;
          }
          .exp__item--right .exp__node {
            left: -2.5rem;
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
