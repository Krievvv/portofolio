'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';

export default function HeroSplit() {
  const [mobileMode, setMobileMode] = useState<'left' | 'center' | 'right'>('center');

  const heroStageRef = useRef<HTMLDivElement>(null);
  const heroCursorHintRef = useRef<HTMLDivElement>(null);
  const portraitWrapperRef = useRef<HTMLDivElement>(null);
  const heroTextLeftRef = useRef<HTMLAnchorElement>(null);
  const heroTextRightRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const targetSplitRef = useRef<number>(50);
  const currentSplitRef = useRef<number>(50);
  const targetShiftXRef = useRef<number>(0);
  const currentShiftXRef = useRef<number>(0);

  const applySideTextFocus = useCallback((splitPercent: number) => {
    // Normalized [-1 (far left/fullstack focus), 0 (center), +1 (far right/backend focus)]
    // When cursor is on LEFT (low clientX), split moves RIGHT (high splitPercent > 50) to reveal LEFT natural photo!
    const bias = (splitPercent - 50) / 42; // +1 = revealing left (<full-stack>), -1 = revealing right (backend & ML)
    const clamped = Math.max(-1, Math.min(1, bias));

    const left = heroTextLeftRef.current;
    const right = heroTextRightRef.current;

    if (left && right) {
      if (clamped > 0.08) {
        // Focusing <full-stack>: Right text slides inward and fades to 0
        const strength = Math.min(1, (clamped - 0.08) / 0.65);
        left.style.opacity = '1';
        left.style.transform = `translateX(${-strength * 14}px)`;
        right.style.opacity = `${Math.max(0, 1 - strength * 1.15)}`;
        right.style.transform = `translateX(${-strength * 34}px)`;
      } else if (clamped < -0.08) {
        // Focusing backend & ML: Left text slides inward and fades to 0
        const strength = Math.min(1, (-clamped - 0.08) / 0.65);
        right.style.opacity = '1';
        right.style.transform = `translateX(${strength * 14}px)`;
        left.style.opacity = `${Math.max(0, 1 - strength * 1.15)}`;
        left.style.transform = `translateX(${strength * 34}px)`;
      } else {
        left.style.opacity = '1';
        left.style.transform = 'translateX(0px)';
        right.style.opacity = '1';
        right.style.transform = 'translateX(0px)';
      }
    }
  }, []);

  const renderSwissDataMatrix = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const maxDim = 680;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    canvas.width = w;
    canvas.height = h;

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const offCtx = off.getContext('2d', { willReadFrequently: true });
    if (!offCtx) return;
    offCtx.drawImage(img, 0, 0, w, h);
    const data = offCtx.getImageData(0, 0, w, h).data;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const step = Math.max(4, Math.round(w / 84));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const idx = (y * w + x) * 4;
        const a = data[idx + 3];
        if (a < 45) continue;

        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        const rightIdx = (y * w + Math.min(w - 1, x + step)) * 4;
        const rightLum =
          (0.299 * data[rightIdx] + 0.587 * data[rightIdx + 1] + 0.114 * data[rightIdx + 2]) / 255;
        const edge = Math.abs(lum - rightLum);

        const darkness = Math.max(0.1, 1 - lum);
        const radius = darkness * (step * 0.52);

        // Multi-tone Swiss Data-Matrix palette (deep slate + cobalt + teal/emerald)
        if (edge > 0.18) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#2563EB' : '#059669';
        } else if (lum < 0.32) {
          ctx.fillStyle = '#0F172A';
        } else if (lum < 0.6) {
          ctx.fillStyle = (x / step + y / step) % 3 === 0 ? '#2563EB' : '#1E3A5F';
        } else {
          ctx.fillStyle = '#0D9488';
        }

        ctx.beginPath();
        ctx.arc(x + step * 0.5, y + step * 0.5, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, []);

  // Check cached image on mount
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      renderSwissDataMatrix(imgRef.current);
    }
  }, [renderSwissDataMatrix]);

  // Interactive mouse animation loop
  useEffect(() => {
    let animId: number;

    const animateHeroLoop = () => {
      const ease = 0.11;
      currentSplitRef.current += (targetSplitRef.current - currentSplitRef.current) * ease;
      currentShiftXRef.current +=
        (targetShiftXRef.current - currentShiftXRef.current) * ease;

      document.documentElement.style.setProperty(
        '--split-x',
        `${currentSplitRef.current.toFixed(2)}%`
      );

      if (portraitWrapperRef.current) {
        portraitWrapperRef.current.style.transform = `translate3d(${currentShiftXRef.current.toFixed(
          2
        )}px, 0, 0)`;
      }

      applySideTextFocus(currentSplitRef.current);

      animId = requestAnimationFrame(animateHeroLoop);
    };

    animId = requestAnimationFrame(animateHeroLoop);

    const stage = heroStageRef.current;
    if (!stage) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      if (heroCursorHintRef.current) {
        heroCursorHintRef.current.style.opacity = '0';
      }

      const rect = stage.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));

      // Moving cursor left reveals MORE of left (<full-stack>), so split line moves right
      targetSplitRef.current = 10 + (1 - relX) * 80;
      // Portrait glides smoothly following cursor direction (±28px)
      targetShiftXRef.current = (relX - 0.5) * 56;
    };

    const handleMouseLeave = () => {
      if (window.innerWidth < 768) return;
      targetSplitRef.current = 50;
      targetShiftXRef.current = 0;
    };

    stage.addEventListener('mousemove', handleMouseMove);
    stage.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.style.setProperty('--split-x', '50%');
    };
  }, [applySideTextFocus]);

  const handleSetMobileHeroMode = (mode: 'left' | 'center' | 'right') => {
    setMobileMode(mode);
    if (mode === 'left') {
      targetSplitRef.current = 94;
      targetShiftXRef.current = 12;
    } else if (mode === 'right') {
      targetSplitRef.current = 6;
      targetShiftXRef.current = -12;
    } else {
      targetSplitRef.current = 50;
      targetShiftXRef.current = 0;
    }
  };

  return (
    <div
      id="hero-stage"
      ref={heroStageRef}
      className="relative bg-pure border-b border-hairline overflow-hidden select-none"
    >
      {/* Very Subtle Architectural Dot Grid */}
      <div className="absolute inset-0 hero-dot-bg opacity-45 pointer-events-none"></div>

      {/* Top Controls Bar inside Hero: Desktop Micro-Hint */}
      <div className="relative z-30 max-w-6xl mx-auto px-5 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between">
        {/* Desktop Cursor Micro-Hint */}
        <div
          ref={heroCursorHintRef}
          id="hero-cursor-hint"
          className="hidden md:inline-flex items-center gap-2 text-[11px] font-mono text-neutral-400 transition-opacity duration-500"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald animate-pulse"></span>
          <span>&larr; move cursor to explore &rarr;</span>
        </div>
        <div className="md:hidden text-[11px] font-mono text-neutral-400">tap mode to preview</div>
      </div>

      {/* Mobile-Only Interactive Switcher */}
      <div className="relative z-30 md:hidden flex justify-center mt-3 px-5">
        <div className="inline-flex items-center p-1 rounded-full bg-offwhite border border-hairline text-[11px] font-mono">
          <button
            type="button"
            data-mobile-mode="left"
            onClick={() => handleSetMobileHeroMode('left')}
            className={`mobile-mode-btn px-3 py-1.5 rounded-full transition-colors ${
              mobileMode === 'left' ? 'bg-heading text-pure' : 'text-bodytext'
            }`}
          >
            &lt;frontend&gt;
          </button>
          <button
            type="button"
            data-mobile-mode="center"
            onClick={() => handleSetMobileHeroMode('center')}
            className={`mobile-mode-btn px-3 py-1.5 rounded-full transition-colors ${
              mobileMode === 'center' ? 'bg-heading text-pure' : 'text-bodytext'
            }`}
          >
            Split
          </button>
          <button
            type="button"
            data-mobile-mode="right"
            onClick={() => handleSetMobileHeroMode('right')}
            className={`mobile-mode-btn px-3 py-1.5 rounded-full transition-colors ${
              mobileMode === 'right' ? 'bg-heading text-pure' : 'text-bodytext'
            }`}
          >
            backend &amp; ML
          </button>
        </div>
      </div>

      {/* Hero Interactive Layout */}
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-4 md:pt-0 pb-0">
        <div className="relative min-h-[430px] sm:min-h-[470px] md:h-[500px] lg:h-[540px] flex flex-col md:block items-center justify-end">
          {/* Left Identity: <frontend> */}
          <div className="relative z-20 md:absolute md:top-[44%] md:-translate-y-1/2 md:left-0 text-center md:text-left md:max-w-[260px] lg:max-w-[310px] mb-4 md:mb-0">
            <div className="enter-left">
              <Link
                ref={heroTextLeftRef}
                id="hero-text-left"
                href="/projects?category=Frontend"
                title="Explore Frontend Projects"
                className="group cursor-pointer block"
              >
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-[44px] whitespace-nowrap font-extrabold tracking-tight text-heading group-hover:underline decoration-2 underline-offset-4 mb-2.5">
                  &lt;frontend&gt;
                </h1>
                <p className="text-sm sm:text-[15px] text-bodytext leading-relaxed max-w-xs mx-auto md:mx-0">
                  Frontend engineer crafting fast, responsive web interfaces with Next.js, React,
                  and TypeScript.
                </p>
              </Link>
            </div>
          </div>

          {/* Right Identity: backend & ML */}
          <div className="relative z-20 md:absolute md:top-[44%] md:-translate-y-1/2 md:right-0 text-center md:text-right md:max-w-[260px] lg:max-w-[310px] mt-4 md:mt-0 mb-5 md:mb-0 order-3 md:order-none">
            <div className="enter-right">
              <Link
                ref={heroTextRightRef}
                id="hero-text-right"
                href="/projects?category=Backend%20%26%20ML"
                title="Explore Backend & ML Projects"
                className="group cursor-pointer block"
              >
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[44px] whitespace-nowrap font-extrabold tracking-tight text-heading group-hover:underline decoration-2 underline-offset-4 mb-2.5">
                  backend &amp; ML
                </h2>
                <p className="text-sm sm:text-[15px] text-bodytext leading-relaxed max-w-xs mx-auto md:ml-auto md:mr-0">
                  Backend engineer &amp; ML researcher building scalable Go Fiber, Node.js,
                  PostgreSQL APIs and BiLSTM models.
                </p>
              </Link>
            </div>
          </div>

          {/* Center: Boxless, Full-Bleed-to-Bottom Interactive Split-Hover Portrait */}
          <div className="relative z-10 w-full max-w-[460px] md:max-w-[540px] lg:max-w-[580px] h-[340px] sm:h-[410px] md:h-[470px] lg:h-[515px] mx-auto md:absolute md:bottom-0 md:inset-x-0 pointer-events-none order-2 md:order-none">
            <div className="enter-bottom w-full h-full">
              {/* Moving Wrapper (tracks cursor horizontally) */}
              <div
                ref={portraitWrapperRef}
                id="portrait-wrapper"
                className="relative w-full h-full"
              >
                {/* LAYER 1 (LEFT): Natural Full-Color Portrait + Subtle Frontend Code */}
                <div id="layer-fullstack" className="absolute inset-0 flex items-end justify-center">
                  {/* Subtle Background Frontend Code Graphics (Left Side Only) */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute left-3 sm:left-5 top-16 sm:top-20 font-mono text-[10px] sm:text-[11px] leading-relaxed text-neutral-300 text-left">
                      <div>&lt;AppRouter&gt;</div>
                      <div className="pl-3">&lt;NextLayout theme=&quot;pure&quot;&gt;</div>
                      <div className="pl-6 text-cobalt/50">useCpkMetrics(data)</div>
                      <div className="pl-3">&lt;/NextLayout&gt;</div>
                      <div>&lt;/AppRouter&gt;</div>
                    </div>
                    <div className="absolute left-6 sm:left-10 bottom-24 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-hairline bg-pure/90 text-[10px] font-mono text-heading/70 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
                      <span>Next.js &bull; TS</span>
                    </div>
                  </div>

                  {/* User's Real Natural Color PNG */}
                  <img
                    ref={imgRef}
                    id="portrait-color"
                    src="/images/fotokulagi-removebg-preview.png"
                    alt="Fikri Firmansyah Natural Portrait"
                    className="relative z-10 w-full h-full object-contain object-bottom"
                    onLoad={(e) => {
                      renderSwissDataMatrix(e.currentTarget);
                    }}
                  />
                </div>

                {/* LAYER 2 (RIGHT): Swiss Data-Matrix Halftone + Backend / BiLSTM Graphics */}
                <div id="layer-backend" className="absolute inset-0 flex items-end justify-center">
                  {/* Subtle Background Backend & ML Graphics (Right Side Only) */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute right-3 sm:right-5 top-14 sm:top-16 font-mono text-[10px] sm:text-[11px] leading-relaxed text-neutral-300 text-right">
                      <div>func PredictBiLSTM() &#123;</div>
                      <div className="pr-3 text-emerald/60">loss := mse(y, yHat)</div>
                      <div className="pr-3">return fiber.JSON(ok)</div>
                      <div>&#125;</div>
                    </div>
                    {/* Minimal Neural Net & Forecasting Curve SVG */}
                    <svg
                      className="absolute right-3 sm:right-6 bottom-16 w-28 sm:w-36 h-24 opacity-60"
                      viewBox="0 0 140 90"
                      fill="none"
                    >
                      <path
                        d="M8 76 C30 72, 42 54, 62 46 C82 38, 96 22, 132 14"
                        stroke="#2563EB"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <path
                        d="M8 78 C32 68, 50 62, 74 42 C96 24, 114 26, 132 18"
                        stroke="#059669"
                        strokeWidth="1.8"
                      />
                      <circle cx="62" cy="46" r="3" fill="#2563EB" />
                      <circle cx="96" cy="28" r="3" fill="#059669" />
                      <circle cx="132" cy="18" r="3.5" fill="#18181B" />
                    </svg>
                  </div>

                  {/* Real-Time Generated Swiss Data-Matrix Halftone Canvas */}
                  <canvas
                    ref={canvasRef}
                    id="portrait-halftone-canvas"
                    className="relative z-10 w-full h-full object-contain object-bottom"
                  ></canvas>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
