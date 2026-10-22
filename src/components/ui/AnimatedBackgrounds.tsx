'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * 1. Interactive Desktop Pointer Glow
 * Tracks cursor position smoothly on non-touch desktop screens without blocking clicks.
 */
export function InteractivePointerGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce), (hover: none)'
    );
    if (mediaQuery.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${
        e.clientY - 260
      }px, 0)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 hidden h-130 w-130 rounded-full opacity-35 blur-[110px] transition-transform duration-300 ease-out lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(139,92,246,0.32) 0%, rgba(34,211,238,0.2) 45%, transparent 70%)',
      }}
    />
  );
}

/**
 * 2. Reusable Animated Aurora + Glowing Orbs Layer
 */
export function AnimatedAurora({
  variant = 'hero',
}: {
  variant?: 'hero' | 'indigo' | 'cta';
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="aurora-band-1 absolute -top-28 -left-24 h-105 w-170 rounded-full opacity-65" />
      <div className="aurora-band-2 absolute top-1/4 -right-28 h-115 w-160 rounded-full opacity-55" />
      {variant === 'hero' && (
        <div
          className="animate-pulse-glow absolute bottom-0 left-1/3 h-90 w-135 rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.28) 0%, rgba(59,130,246,0.22) 60%, transparent 100%)',
          }}
        />
      )}
      {variant === 'cta' && (
        <div
          className="animate-pulse-glow absolute top-1/2 left-1/2 h-110 w-180 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(139,92,246,0.38) 50%, rgba(236,72,153,0.25) 85%, transparent 100%)',
          }}
        />
      )}
      <div className="tech-grid-overlay absolute inset-0 mask-[radial-gradient(ellipse_75%_65%_at_50%_35%,#000_55%,transparent_100%)]" />
    </div>
  );
}

/**
 * 3. Lightweight Canvas Particle & Node Network Field
 * Automatically scales down particle count on mobile and pauses when prefers-reduced-motion is enabled.
 */
export function ParticleField({ density = 28 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const count = window.innerWidth < 768 ? Math.min(12, density) : density;
    const palette = ['#8B5CF6', '#3B82F6', '#22D3EE', '#EC4899'];

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.8 + 1,
      color: palette[i % palette.length],
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = '#60A5FA';
            ctx.globalAlpha = (1 - dist / 135) * 0.16;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * 4. Scroll-Triggered Entrance Animation Wrapper (IntersectionObserver)
 * Triggers once when entering the viewport; respects prefers-reduced-motion.
 */
export function RevealOnScroll({
  children,
  delayMs = 0,
  className = '',
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frameId = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-7 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 5. Pointer-Reactive Luminous Border Card
 */
export function GradientBorderCard({
  children,
  className = '',
  glowColor = 'rgba(139, 92, 246, 0.22)',
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`luminous-border-card group relative overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}