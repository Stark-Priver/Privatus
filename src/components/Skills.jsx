/* ============================================
   Skills Component — Mobile-First
   Clustered skill cards with animated rings.
   Flutter prominently featured with gold styling.
   ============================================ */
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import {
  SiFlutter,
  SiDart,
  SiReact,
  SiGo,
  SiDjango,
  SiFastapi,
  SiPython,
  SiPostgresql,
  SiSqlite,
  SiFigma,
  SiAdobexd,
  SiAdobeaftereffects,
  SiAdobepremierepro,
  SiAdobephotoshop,
  SiAdobeaudition,
  SiGit,
  SiGithub,
  SiLinux,
  SiPostman,
} from 'react-icons/si';
import { TbApi, TbBrain, TbDatabase } from 'react-icons/tb';

/* ---- Skill Ring SVG ---- */
function SkillRing({ name, percent, size = 56, isFlutter = false, inView, icon }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const strokeColor = isFlutter ? 'var(--flutter-gold)' : 'var(--accent-cyan)';
  const iconSize = size * 0.34;

  return (
    <div className="skill-ring" style={{ width: size, textAlign: 'center' }}>
      <div className="skill-ring__svg-wrap" style={{ width: size, height: size, position: 'relative' }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Track ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--glass-border)"
            strokeWidth="4"
          />
          {/* Progress ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={inView ? offset : circumference}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        {icon && (
          <span
            className="skill-ring__icon"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: iconSize,
              color: isFlutter ? 'var(--flutter-gold)' : 'var(--accent-cyan)',
              display: 'flex',
              opacity: 0.85,
            }}
          >
            {icon}
          </span>
        )}
      </div>
      <span
        className="skill-ring__label"
        style={{ color: isFlutter ? 'var(--flutter-gold)' : 'var(--text-muted)' }}
      >
        {name}
      </span>
      {isFlutter && <span className="skill-ring__expert">Expert</span>}
    </div>
  );
}

/* ---- Cluster Data ---- */
const clusters = [
  {
    icon: <SiFlutter />,
    title: 'Cross-Platform Mobile',
    isFlutter: true,
    tagline: 'Cross-platform iOS & Android — single codebase, native performance',
    skills: [
      { name: 'Flutter', percent: 95, icon: <SiFlutter /> },
      { name: 'React Native', percent: 72, icon: <SiReact /> },
      { name: 'Dart', percent: 90, icon: <SiDart /> },
    ],
  },
  {
    icon: <SiGo />,
    title: 'Backend Engineering',
    skills: [
      { name: 'Go', percent: 78, icon: <SiGo /> },
      { name: 'Django', percent: 80, icon: <SiDjango /> },
      { name: 'FastAPI', percent: 82, icon: <SiFastapi /> },
      { name: 'REST APIs', percent: 88, icon: <TbApi /> },
    ],
  },
  {
    icon: <SiPython />,
    title: 'AI & Machine Learning',
    skills: [
      { name: 'Python', percent: 85, icon: <SiPython /> },
      { name: 'ML Integration', percent: 75, icon: <TbBrain /> },
      { name: 'Data Pipelines', percent: 70, icon: <TbDatabase /> },
    ],
  },
  {
    icon: <SiPostgresql />,
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', percent: 82, icon: <SiPostgresql /> },
      { name: 'SQLite', percent: 80, icon: <SiSqlite /> },
      { name: 'Schema Design', percent: 78, icon: <TbDatabase /> },
    ],
  },
  {
    icon: <SiFigma />,
    title: 'UI/UX Design',
    skills: [
      { name: 'Figma', percent: 85, icon: <SiFigma /> },
      { name: 'Adobe XD', percent: 78, icon: <SiAdobexd /> },
      { name: 'Design Systems', percent: 80, icon: <SiFigma /> },
    ],
  },
  {
    icon: <SiAdobepremierepro />,
    title: 'Multimedia Production',
    skills: [
      { name: 'After Effects', percent: 75, icon: <SiAdobeaftereffects /> },
      { name: 'Premiere Pro', percent: 78, icon: <SiAdobepremierepro /> },
      { name: 'Photoshop', percent: 80, icon: <SiAdobephotoshop /> },
      { name: 'Audition', percent: 70, icon: <SiAdobeaudition /> },
    ],
  },
  {
    icon: <SiGit />,
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git', percent: 88, icon: <SiGit /> },
      { name: 'GitHub', percent: 85, icon: <SiGithub /> },
      { name: 'Linux', percent: 75, icon: <SiLinux /> },
      { name: 'Postman', percent: 80, icon: <SiPostman /> },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="skills section" id="skills" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        Skills & Expertise
      </motion.h2>

      <div className="skills__grid">
        {clusters.map((cluster, i) => (
          <motion.div
            key={cluster.title}
            className={`skills__card ${cluster.isFlutter ? 'skills__card--flutter' : ''}`}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={i}
          >
            <div className="skills__card-header">
              <span
                className="skills__card-icon"
                style={{ color: cluster.isFlutter ? 'var(--flutter-gold)' : 'var(--accent-cyan)' }}
              >
                {cluster.icon}
              </span>
              <h3 className="skills__card-title">{cluster.title}</h3>
            </div>

            {cluster.tagline && (
              <p className="skills__card-tagline">{cluster.tagline}</p>
            )}

            <div className="skills__rings">
              {cluster.skills.map((skill) => (
                <SkillRing
                  key={skill.name}
                  name={skill.name}
                  percent={skill.percent}
                  size={56}
                  isFlutter={cluster.isFlutter && skill.name === 'Flutter'}
                  inView={inView}
                  icon={skill.icon}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        /* ---- Skills Base (Mobile) ---- */
        .skills__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }

        .skills__card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: 0.75rem;
          transition: border-color 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .skills__card:hover {
          border-color: var(--card-hover-border);
        }
        .skills__card--flutter {
          border-color: rgba(255, 215, 0, 0.2);
        }
        .skills__card--flutter:hover {
          border-color: rgba(255, 215, 0, 0.45);
        }

        .skills__card-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: var(--space-xs);
        }
        .skills__card-icon {
          font-size: 1.1rem;
          display: flex;
        }
        .skills__card-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .skills__card-tagline {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--flutter-gold);
          margin-bottom: 0.4rem;
          opacity: 0.8;
          line-height: 1.3;
        }

        .skills__rings {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
          margin-top: auto;
        }

        /* Skill Ring */
        .skill-ring {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }
        .skill-ring__label {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          white-space: nowrap;
        }
        .skill-ring__expert {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          color: var(--flutter-gold);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 500;
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .skills__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .skills__grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        @media (min-width: 1280px) {
          .skills__grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
