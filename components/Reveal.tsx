'use client';

import { useEffect, useRef, useState } from 'react';

type RevealVariant = 'left' | 'right' | 'bottom' | 'stagger';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  className?: string;
  delayMs?: number;
}

const VARIANT_CLASSES: Record<RevealVariant, string> = {
  left: 'anim-from-left',
  right: 'anim-from-right',
  bottom: 'anim-from-bottom',
  stagger: 'stagger-item',
};

/**
 * React-safe scroll/viewport reveal wrapper that never causes SSR hydration mismatches
 * and immediately reveals elements already inside the viewport on hard reload.
 */
export default function Reveal({
  children,
  variant = 'bottom',
  className = '',
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 100 && rect.bottom > -100) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${VARIANT_CLASSES[variant]} ${isVisible ? 'in-view' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
