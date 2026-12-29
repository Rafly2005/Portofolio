import { useEffect, useRef } from 'react';

const DARK_COLORS = [
  [59, 130, 246],
  [37, 99, 235],
  [99, 102, 241],
  [139, 92, 246],
];
const LIGHT_COLORS = [
  [96, 165, 250],
  [59, 130, 246],
  [129, 140, 248],
  [165, 180, 252],
];

function createParticles(width, height, colors) {
  const area = width * height;
  const mobile = width < 640;
  const count = Math.max(
    mobile ? 25 : 48,
    Math.min(mobile ? 52 : 112, Math.round(area / (mobile ? 14500 : 6900))),
  );

  return Array.from({ length: count }, () => {
    const depth = Math.random();
    return {
      x: 0.5 + (Math.random() - 0.5) * (mobile ? 0.54 : 0.66),
      spread: 0.07 + depth * 0.13,
      yOffset: (Math.random() - 0.5) * (0.12 + depth * 0.23),
      phase: Math.random() * Math.PI * 2,
      speed: 0.16 + depth * 0.3,
      size: 0.55 + depth * 1.4,
      opacity: 0.2 + Math.random() * 0.46,
      depth,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  });
}

export default function HeroParticleBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !section || !context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let particles = [];
    let animationFrame = 0;
    let previousTime = 0;
    let elapsed = 0;
    let isVisible = !document.hidden;

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      particles = createParticles(width, height, theme === 'light' ? LIGHT_COLORS : DARK_COLORS);
      draw(elapsed, false);
    };

    const draw = (time, animate) => {
      context.clearRect(0, 0, width, height);
      const pointerX = pointer.active ? pointer.x : 0.55;
      const pointerY = pointer.active ? pointer.y : 0.5;
      const parallaxX = pointer.active ? (pointerX - 0.55) * 13 : 0;
      const parallaxY = pointer.active ? (pointerY - 0.5) * 10 : 0;

      const bloom = context.createRadialGradient(
        width * 0.56 + parallaxX,
        height * 0.52 + parallaxY,
        0,
        width * 0.56 + parallaxX,
        height * 0.52 + parallaxY,
        Math.min(width * 0.4, 430),
      );
      bloom.addColorStop(0, theme === 'light' ? 'rgba(59, 130, 246, 0.035)' : 'rgba(50, 83, 204, 0.055)');
      bloom.addColorStop(0.48, theme === 'light' ? 'rgba(129, 140, 248, 0.018)' : 'rgba(76, 62, 178, 0.028)');
      bloom.addColorStop(1, 'rgba(76, 62, 178, 0)');
      context.fillStyle = bloom;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        const x = particle.x * width + Math.sin(time * particle.speed + particle.phase) * 9 * particle.depth + parallaxX * particle.depth;
        const wave = Math.sin(particle.x * Math.PI * 5.2 + time * 0.22 + particle.phase) * particle.spread;
        const y = height * (0.5 + wave + particle.yOffset) + parallaxY * particle.depth;
        const twinkle = animate ? 0.63 + Math.sin(time * 0.75 + particle.phase) * 0.37 : 0.72;
        const alpha = particle.opacity * twinkle * (theme === 'light' ? 0.7 : 1);
        const [red, green, blue] = particle.color;

        context.beginPath();
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha * 0.22})`;
        context.arc(x, y, particle.size * 3.1, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
      });
    };

    const animate = (timestamp) => {
      if (!isVisible || reducedMotion.matches) {
        animationFrame = 0;
        return;
      }
      if (previousTime) elapsed += Math.min((timestamp - previousTime) / 1000, 0.05);
      previousTime = timestamp;
      draw(elapsed, true);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (animationFrame || !isVisible || reducedMotion.matches) return;
      previousTime = 0;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) start();
      else if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        draw(elapsed, false);
      } else start();
    };

    const handlePointerMove = (event) => {
      const bounds = section.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width;
      pointer.y = (event.clientY - bounds.top) / bounds.height;
      pointer.active = true;
    };

    const handlePointerLeave = () => { pointer.active = false; };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotion.addEventListener('change', handleMotionChange);
    resize();
    start();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotion.removeEventListener('change', handleMotionChange);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-particle-canvas" aria-hidden="true" />;
}
