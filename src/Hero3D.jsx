import React from 'react';

/**
 * 3D-projected atmospheric starfield, water-light motes, and subtle
 * architectural perspective grid rendered on a lightweight canvas.
 */
function HeroDepthCanvas({ reducedMotion }) {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const PARTICLE_COUNT = 95;
    const Z_DEPTH = 900;
    const FOV = 420;

    const palette = [
      '244, 242, 236', // ivory
      '212, 185, 130', // champagne gold
      '168, 187, 204', // moonlight blue
      '189, 82, 97',   // subtle craft crimson glint
    ];

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1100,
      z: Math.random() * Z_DEPTH + 40,
      size: Math.random() * 1.8 + 0.6,
      speed: Math.random() * 0.35 + 0.12,
      color: i % 14 === 0 ? palette[3] : i % 3 === 0 ? palette[1] : i % 2 === 0 ? palette[2] : palette[0],
      alpha: Math.random() * 0.55 + 0.25,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawPerspectiveGrid = (cx, cy) => {
      ctx.save();
      const horizonY = cy + height * 0.08;
      const gridBottom = height + 40;
      const vanishingX = cx;

      ctx.strokeStyle = 'rgba(212, 185, 130, 0.075)';
      ctx.lineWidth = 1;

      const rays = 14;
      for (let i = -rays / 2; i <= rays / 2; i += 1) {
        const spreadX = vanishingX + i * (width * 0.16);
        ctx.beginPath();
        ctx.moveTo(vanishingX, horizonY);
        ctx.lineTo(spreadX, gridBottom);
        ctx.stroke();
      }

      const rows = 7;
      for (let r = 1; r <= rows; r += 1) {
        const t = (r / rows) ** 2.1;
        const y = horizonY + t * (gridBottom - horizonY);
        ctx.strokeStyle = `rgba(168, 187, 204, ${(0.03 + t * 0.055).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.restore();
    };

    const renderFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      drawPerspectiveGrid(cx, cy);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          p.z -= p.speed;
          if (p.z <= 20) {
            p.z = Z_DEPTH;
            p.x = (Math.random() - 0.5) * 1800;
            p.y = (Math.random() - 0.5) * 1100;
          }
        }

        const scale = FOV / (FOV + p.z);
        const projX = cx + p.x * scale;
        const projY = cy + p.y * scale;

        if (projX < -20 || projX > width + 20 || projY < -20 || projY > height + 20) {
          continue;
        }

        const depthFade = 1 - p.z / Z_DEPTH;
        const radius = Math.max(0.5, p.size * scale * 1.45);
        const alpha = p.alpha * depthFade;

        ctx.beginPath();
        ctx.arc(projX, projY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (depthFade > 0.62 && radius > 1.4) {
          ctx.beginPath();
          ctx.arc(projX, projY, radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (reducedMotion) {
      renderFrame(false);
    } else {
      const loop = () => {
        renderFrame(true);
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [reducedMotion]);

  return <canvas className="hero-depth-canvas" ref={canvasRef} aria-hidden="true" />;
}

export function NightHero() {
  const heroRef = React.useRef(null);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  React.useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    if (reducedMotion) {
      hero.style.setProperty('--scroll-depth', '0');
      return undefined;
    }

    const handleScroll = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      hero.style.setProperty('--scroll-depth', progress.toFixed(4));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  return (
    <section className="hero night-hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-3d-scene">
        <div className="hero-plane-bg">
          <img
            className="scene-image"
            src="/images/archex-night-close.webp"
            alt="A quiet sea at night reflecting the lights of a close waterfront skyline beneath a starry sky."
            fetchPriority="high"
          />
        </div>

        <HeroDepthCanvas reducedMotion={reducedMotion} />

        <div className="hero-shade" aria-hidden="true" />

        <p className="hero-kicker">AN ECOSYSTEM of TECHNOLOGY &amp; CREATIVITY</p>

        <div className="hero-word-wrap">
          <span className="hero-word-depth" aria-hidden="true">ARCHEX</span>
          <h1 className="hero-word" id="hero-title">ARCHEX</h1>
        </div>

        <div className="hero-actions" aria-label="Explore the Archex practices">
          <a className="hero-btn hero-btn-studio" href="https://studio.archexweb.in/" target="_blank" rel="noreferrer">
            <span className="hero-btn-label">Studio</span>
            <span className="hero-btn-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="hero-btn hero-btn-craft" href="https://craft.archexweb.in/" target="_blank" rel="noreferrer">
            <span className="hero-btn-label">Craft</span>
            <span className="hero-btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <a className="hero-scroll" href="#showcase">Scroll to explore <span aria-hidden="true">↓</span></a>
    </section>
  );
}
