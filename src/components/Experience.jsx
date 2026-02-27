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
          padding-left: 1.5rem;
        }

        /* Vertical line — left edge */
        .exp__line {
          position: absolute;
          left: 4px;
          top: 0;
          bottom: 0;
          width: 1.5px;
          background: linear-gradient(180deg, var(--accent-cyan), var(--accent-violet));
          opacity: 0.4;
        }

        /* Timeline item */
        .exp__item {
          position: relative;
          margin-bottom: 0.75rem;
        }

        /* Node */
        .exp__node {
          position: absolute;
          left: -1.5rem;
          top: 1rem;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--accent-cyan);
          box-shadow: 0 0 6px rgba(0, 245, 255, 0.4);
          transform: translateX(0px);
        }

        /* Card */
        .exp__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.75rem 0.85rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .exp__card:hover {
          border-color: var(--card-hover-border);
          box-shadow: 0 2px 12px rgba(0, 245, 255, 0.06);
        }

        .exp__card-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }
        .exp__card-icon {
          color: var(--accent-cyan);
          font-size: 0.9rem;
          flex-shrink: 0;
        }
        .exp__card-company {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: 0.3px;
        }
        .exp__card-role {
          font-size: 0.72rem;
          color: var(--accent-cyan);
          opacity: 0.85;
          font-weight: 500;
        }
        .exp__card-meta {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          color: var(--text-dim);
          margin-bottom: 0.4rem;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .exp__card-bullets {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .exp__card-bullets li {
          font-size: 0.72rem;
          color: var(--text-muted);
          padding-left: 0.85rem;
          position: relative;
          line-height: 1.5;
        }
        .exp__card-bullets li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.5em;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--accent-cyan);
          opacity: 0.6;
        }

        /* ---- Desktop (1024px) — Centered alternating ---- */
        @media (min-width: 1024px) {
          .exp__timeline {
            padding-left: 0;
            max-width: 720px;
            margin: 0 auto;
          }

          .exp__line {
            left: 50%;
            transform: translateX(-50%);
          }

          .exp__item {
            width: 46%;
          }

          .exp__item--left {
            margin-left: 0;
            margin-right: auto;
            text-align: right;
          }
          .exp__item--left .exp__node {
            left: auto;
            right: -2rem;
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
            left: -2rem;
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
