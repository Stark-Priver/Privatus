/* ============================================
   Contact Component — Mobile-First
   Contact form, email/phone/GitHub links.
   ============================================ */
import { useState } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiGithub, FiSend } from 'react-icons/fi';

const contactLinks = [
  {
    icon: <FiMail />,
    label: 'privertuscosmas@gmail.com',
    href: 'mailto:privertuscosmas@gmail.com',
  },
  {
    icon: <FiPhone />,
    label: '+255 752 747 681',
    href: 'tel:+255752747681',
  },
  {
    icon: <FiGithub />,
    label: 'github.com/Stark-Priver',
    href: 'https://github.com/Stark-Priver',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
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
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={1}
        >
          {contactLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="contact__link-btn"
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span className="contact__link-icon">{link.icon}</span>
              <span>{link.label}</span>
            </a>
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
          <div className="contact__field">
            <label htmlFor="contact-name" className="contact__label">
              Name
            </label>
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
            <label htmlFor="contact-email" className="contact__label">
              Email
            </label>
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

          <div className="contact__field">
            <label htmlFor="contact-message" className="contact__label">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              className="contact__input contact__textarea"
              placeholder="Tell me about your project..."
            />
          </div>

          <button type="submit" className="contact__submit" disabled={submitted}>
            {submitted ? 'Message Sent' : 'Send Message'}
            {!submitted && <FiSend style={{ marginLeft: '0.5rem' }} />}
          </button>
        </motion.form>
      </div>

      <style>{`
        /* ---- Contact Base (Mobile) ---- */
        .contact__grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        /* Links */
        .contact__links {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .contact__link-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-heading);
          font-size: var(--text-body);
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.875rem var(--space-sm);
          min-height: 48px;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .contact__link-btn:hover {
          border-color: var(--card-hover-border);
          color: var(--accent-cyan);
        }
        .contact__link-icon {
          font-size: 1.2rem;
          color: var(--accent-cyan);
          display: flex;
        }

        /* Form */
        .contact__form {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .contact__field {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .contact__label {
          font-family: var(--font-heading);
          font-size: var(--text-small);
          color: var(--text-dim);
          font-weight: 500;
        }
        .contact__input {
          font-family: var(--font-body);
          font-size: var(--text-body);
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.75rem var(--space-sm);
          min-height: 48px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact__input::placeholder {
          color: var(--text-dim);
        }
        .contact__input:focus {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 2px var(--accent-glow);
        }
        .contact__textarea {
          resize: vertical;
          min-height: 120px;
        }

        .contact__submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: var(--text-body);
          font-weight: 500;
          background: var(--accent-cyan);
          color: var(--bg-primary);
          border: none;
          border-radius: 4px;
          padding: 0.875rem 2rem;
          min-height: 48px;
          width: 100%;
          transition: box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .contact__submit:disabled {
          opacity: 0.7;
        }
        .contact__submit:active {
          transform: scale(0.97);
        }

        /* ---- Tablet (768px) ---- */
        @media (min-width: 768px) {
          .contact__grid {
            max-width: 560px;
            margin: 0 auto;
          }
          .contact__submit {
            width: auto;
            align-self: flex-start;
          }
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .contact__submit:hover {
            box-shadow: 0 0 16px rgba(0, 245, 255, 0.25);
          }
        }
      `}</style>
    </section>
  );
}
