/* ============================================
   FlutterStrip Component
   Infinite CSS marquee ticker highlighting
   Flutter expertise between Skills & Experience.
   ============================================ */

export default function FlutterStrip() {
  const text =
    'Flutter Developer — Building for iOS & Android with a Single Codebase — Cross-Platform Specialist — Native Performance — ';

  return (
    <section className="flutter-strip" aria-label="Flutter expertise highlight">
      <div className="flutter-strip__track">
        <span className="flutter-strip__text">{text}</span>
        <span className="flutter-strip__text" aria-hidden="true">{text}</span>
        <span className="flutter-strip__text" aria-hidden="true">{text}</span>
        <span className="flutter-strip__text" aria-hidden="true">{text}</span>
      </div>

      <style>{`
        /* ---- FlutterStrip Base (Mobile) ---- */
        .flutter-strip {
          width: 100%;
          overflow: hidden;
          background: #0D0D16;
          border-top: 1px solid var(--accent-cyan);
          border-bottom: 1px solid var(--accent-cyan);
          padding: var(--space-sm) 0;
          user-select: none;
        }

        .flutter-strip__track {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        .flutter-strip:hover .flutter-strip__track {
          animation-play-state: paused;
        }

        .flutter-strip__text {
          font-family: var(--font-mono);
          font-size: 14px;
          font-variant: small-caps;
          color: var(--accent-cyan);
          white-space: nowrap;
          padding-right: 2rem;
          letter-spacing: 1.5px;
        }

        /* ---- Desktop (1024px) ---- */
        @media (min-width: 1024px) {
          .flutter-strip__text {
            font-size: 16px;
          }
          .flutter-strip__track {
            animation-duration: 22s;
          }
        }
      `}</style>
    </section>
  );
}
