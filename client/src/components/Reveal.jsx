import React, { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Animates a real numeric NGO figure when scrolled into view.
 * Never invents numbers: displays placeholders like '—' as-is.
 */
export function AnimatedStat({ value }) {
  const ref = useRef(null);
  const raw = String(value ?? '—').trim();
  const match = raw.match(/^([\d,]+)(\+?)$/);
  const target = match ? Number(match[1].replace(/,/g, '')) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : raw || '—');

  useEffect(() => {
    if (target === null || Number.isNaN(target)) {
      setDisplay(raw || '—');
      return undefined;
    }
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      setDisplay(raw);
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(raw);
      return undefined;
    }

    let rafId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(node);
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          setDisplay(`${current.toLocaleString('en-IN')}${suffix}`);
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setDisplay(raw);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [raw, target, suffix]);

  return (
    <span ref={ref} className="ledger-value">
      {display}
    </span>
  );
}
