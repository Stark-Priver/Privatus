/* ============================================
   Education Component — Mobile-First
   Cards for diploma and secondary cert.
   ============================================ */
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { MdSchool } from 'react-icons/md';

const entries = [
  {
    degree: 'Diploma in Computer Science',
    institution: 'Mbeya University of Science & Technology (MUST)',
    period: 'Oct 2023 – Dec 2025',
  },
  {
    degree: 'Ordinary Secondary Certificate',
    institution: 'Kaisho Secondary School',
    period: 'Jan 2019 – Nov 2022',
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
            <MdSchool className="edu__card-icon" />
            <h3 className="edu__card-degree">{entry.degree}</h3>
            <p className="edu__card-institution">{entry.institution}</p>
            <p className="edu__card-period">{entry.period}</p>
          </motion.div>
        ))}
      </div>

      <style>{`
        /* ---- Education Base (Mobile) ---- */
        .edu__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-md);
        }

        .edu__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: var(--space-md);
          transition: border-color 0.3s ease;
        }
        .edu__card:hover {
          border-color: var(--card-hover-border);
        }

        .edu__card-icon {
          font-size: 1.8rem;
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
        }
        .edu__card-degree {
          font-family: var(--font-heading);
          font-size: var(--text-h2);
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }
        .edu__card-institution {
          font-size: var(--text-body);
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }
        .edu__card-period {
          font-family: var(--font-mono);
          font-size: var(--text-mono);
          color: var(--text-dim);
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
