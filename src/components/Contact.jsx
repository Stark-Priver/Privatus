/* ============================================
   Contact Component — Mobile-First
   Contact form, email/phone/GitHub links.
   ============================================ */
import { useState } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiGithub, FiSend, FiMapPin } from 'react-icons/fi';

const contactLinks = [
  {
    icon: <FiMail />,
    label: 'privertuscosmas@gmail.com',
    href: 'mailto:privertuscosmas@gmail.com',
    color: '#00F5FF',
  },
  {
    icon: <FiPhone />,
    label: '+255 752 747 681',
    href: 'tel:+255752747681',
    color: '#7B2FFF',
  },
  {
    icon: <FiGithub />,
    label: 'github.com/Stark-Priver',
    href: 'https://github.com/Stark-Priver',
    color: '#00F5FF',
  },
  {
    icon: <FiMapPin />,
    label: 'Mbeya, Tanzania',
    href: '#',
    color: '#7B2FFF',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08 },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const linkItem = {
  hidden: { opacity: 0, x: -15 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    /* In production, wire to a backend or service like EmailJS / Formspree */
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="contact section" id="contact" ref={ref}>
      <motion.h2
        className="section__title"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        Get In Touch
      </motion.h2>

      <div className="contact__grid">
        {/* Contact Links */}
        <motion.div
          className="contact__links"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <p className="contact__intro">
            Have a project in mind or want to collaborate? Feel free to reach out.
          </p>
          {contactLinks.map((link) => (
            <motion.a
              key={link.href + link.label}
              href={link.href}
              className="contact__link-btn"
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              variants={linkItem}
              whileHover={{ x: 4 }}
            >
              <span className="contact__link-icon" style={{ color: link.color }}>{link.icon}</span>
              <span>{link.label}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          className="contact__form"
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={2}
        >
          <div className="contact__form-row">
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="contact__input"
                placeholder="Your name"
              />
            </div>
            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="contact__input"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="contact__field">
            <label htmlFor="contact-message" className="contact__label">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              required
              value={formData.message}
              onChange={handleChange}
              className="contact__input contact__textarea"
              placeholder="Tell me about your project..."
            />
          </div>

          <motion.button
            type="submit"
            className="contact__submit"
            disabled={submitted}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {submitted ? '✓ Message Sent!' : 'Send Message'}
            {!submitted && <FiSend style={{ marginLeft: '0.4rem' }} />}
          </motion.button>
        </motion.form>
      </div>

      <style>{`
        /* ---- Contact Base (Mobile) ---- */
        .contact__grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 640px;
          margin: 0 auto;
        }

        .contact__intro {
          font-size: 0.72rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 0.25rem;
        }

        /* Links */
        .contact__links {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .contact__link-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 5px;
          padding: 0.55rem 0.75rem;
          transition: border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact__link-btn:hover {
          border-color: var(--card-hover-border);
          color: var(--text-primary);
          box-shadow: 0 1px 8px rgba(0, 245, 255, 0.06);
        }
        .contact__link-icon {
          font-size: 0.9rem;
          display: flex;
          flex-shrink: 0;
        }

        /* Form */
        .contact__form {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.85rem;
        }
        .contact__form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.5rem;
        }
        .contact__field {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .contact__label {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          color: var(--text-dim);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }
        .contact__input {
          font-family: var(--font-body);
          font-size: 0.75rem;
          background: var(--bg-primary);
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
          border-radius: 4px;
          padding: 0.5rem 0.65rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact__input::placeholder {
          color: var(--text-dim);
          font-size: 0.68rem;
        }
        .contact__input:focus {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 2px var(--accent-glow);
        }
        .contact__textarea {
          resize: vertical;
          min-height: 80px;
        }

        .contact__submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 600;
          background: var(--accent-cyan);
          color: var(--bg-primary);
          border: none;
          border-radius: 4px;
          padding: 0.55rem 1.25rem;
          width: 100%;
          cursor: pointer;
          transition: box-shadow 0.2s ease, opacity 0.2s ease;
          letter-spacing: 0.3px;
        }
        .contact__submit:disabled {
          opacity: 0.7;
          background: #22c55e;
          color: #fff;
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .contact__grid {
            display: grid;
            grid-template-columns: 1fr 1.4fr;
            gap: 1rem;
            max-width: 720px;
          }
          .contact__form-row {
            grid-template-columns: 1fr 1fr;
          }
          .contact__submit {
            width: auto;
            align-self: flex-start;
          }
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .contact__submit:hover {
            box-shadow: 0 0 12px rgba(0, 245, 255, 0.2);
          }
        }
      `}</style>
    </section>
  );
}
