/* ============================================
   ParticleBackground — Global particle canvas
   Renders a fixed-position particle field behind
   all sections for a unified animated background.
   ============================================ */
import { useCallback, useEffect, useState } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

export default function ParticleBackground() {
  const [particleCount, setParticleCount] = useState(50);

  useEffect(() => {
    const check = () => setParticleCount(window.innerWidth >= 1024 ? 100 : 40);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const init = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const config = {
    fullScreen: false,
    particles: {
      number: { value: particleCount },
      color: { value: '#00F5FF' },
      opacity: { value: 0.1 },
      size: { value: { min: 0.8, max: 2 } },
      move: {
        enable: true,
        speed: 0.4,
        direction: 'none',
        outModes: 'out',
      },
      links: {
        enable: true,
        color: '#00F5FF',
        opacity: 0.04,
        distance: 140,
      },
    },
    detectRetina: true,
  };

  return (
    <Particles
      id="global-particles"
      init={init}
      options={config}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
