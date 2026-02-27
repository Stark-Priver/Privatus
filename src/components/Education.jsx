/* ============================================
   Education Component — Mobile-First
   Cards for diploma and secondary cert.
   ============================================ */
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { MdSchool, MdLocationOn } from 'react-icons/md';
import { FiCalendar, FiBookOpen } from 'react-icons/fi';

const entries = [
  {
    degree: 'Diploma in Computer Science',
    institution: 'Mbeya University of Science & Technology (MUST)',
    location: 'Mbeya, Tanzania',
    period: 'Oct 2023 – Dec 2025',
    type: 'Diploma',
    highlights: [
      'Software Engineering & System Design',
      'Data Structures & Algorithms',
      'Mobile Application Development',
      'Database Management Systems',
    ],
  },
  {
    degree: 'Ordinary Secondary Certificate',
    institution: 'Kaisho Secondary School',
    location: 'Kyerwa, Kagera, Tanzania',
    period: 'Jan 2019 – Nov 2022',
    type: 'Certificate',
    highlights: [
      'Physics, Chemistry & Mathematics',
      'Computer Studies',
      'English & Kiswahili',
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

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section className="edu section" id="education" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        Education
      </motion.h2>

      <div className="edu__grid">
        {entries.map((entry, i) => (
          <motion.div
            key={entry.degree}
            className="edu__card"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={i}
          >
            <div className="edu__card-header">
              <MdSchool className="edu__card-icon" />
              <span className="edu__card-type">{entry.type}</span>
            </div>
            <h3 className="edu__card-degree">{entry.degree}</h3>
            <p className="edu__card-institution">{entry.institution}</p>
            <div className="edu__card-meta">
              <span className="edu__card-meta-item">
                <MdLocationOn /> {entry.location}
              </span>
              <span className="edu__card-meta-item">
                <FiCalendar /> {entry.period}
              </span>
            </div>
            {entry.highlights && (
              <div className="edu__card-highlights">
                <span className="edu__card-highlights-label"><FiBookOpen /> Key Subjects</span>
                <ul className="edu__card-list">
                  {entry.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <style>{`
        /* ---- Education Base (Mobile) ---- */
        .edu__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }

        .edu__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.75rem 0.85rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .edu__card:hover {
          border-color: var(--card-hover-border);
          box-shadow: 0 2px 12px rgba(0, 245, 255, 0.06);
        }

        .edu__card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.35rem;
        }
        .edu__card-icon {
          font-size: 1.1rem;
          color: var(--accent-cyan);
        }
        .edu__card-type {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          color: var(--accent-cyan);
          background: rgba(0, 245, 255, 0.08);
          border: 1px solid rgba(0, 245, 255, 0.15);
          padding: 0.15rem 0.45rem;
          border-radius: 3px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          font-weight: 500;
        }

        .edu__card-degree {
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
          letter-spacing: 0.2px;
        }
        .edu__card-institution {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-bottom: 0.3rem;
        }

        .edu__card-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 0.4rem;
        }
        .edu__card-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-family: var(--font-mono);
          font-size: 0.6rem;
          color: var(--text-dim);
          letter-spacing: 0.3px;
        }
        .edu__card-meta-item svg {
          font-size: 0.7rem;
          color: var(--accent-cyan);
          opacity: 0.7;
        }

        .edu__card-highlights {
          border-top: 1px solid var(--glass-border);
          padding-top: 0.35rem;
          margin-top: 0.15rem;
        }
        .edu__card-highlights-label {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.6px;
          margin-bottom: 0.25rem;
        }
        .edu__card-highlights-label svg {
          font-size: 0.65rem;
          color: var(--accent-cyan);
          opacity: 0.6;
        }
        .edu__card-list {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .edu__card-list li {
          font-size: 0.68rem;
          color: var(--text-muted);
          padding-left: 0.75rem;
          position: relative;
          line-height: 1.45;
        }
        .edu__card-list li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.45em;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--accent-cyan);
          opacity: 0.5;
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .edu__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
