'use client';

import { useState, useEffect } from 'react';
import Reveal from '@/components/Reveal';

const SKILLS = [
  { name: 'Next.js / React / TypeScript', width: '92%', color: 'bg-heading' },
  { name: 'Node.js / Express / Go Fiber', width: '88%', color: 'bg-heading' },
  { name: 'PostgreSQL / Prisma / MongoDB', width: '86%', color: 'bg-cobalt' },
  { name: 'Python / BiLSTM / Time-Series ML', width: '82%', color: 'bg-emerald' },
  { name: 'REST & GraphQL API Design', width: '85%', color: 'bg-heading' },
];

export default function AboutCharts() {
  const [highlighted, setHighlighted] = useState<'frontend' | 'backend' | null>(null);
  const [donutFullOffset, setDonutFullOffset] = useState<number>(414.69);
  const [donutBackOffset, setDonutBackOffset] = useState<number>(414.69);
  const [barWidths, setBarWidths] = useState<string[]>(SKILLS.map(() => '0%'));

  useEffect(() => {
    // Animate donut chart stroke offsets
    const donutTimer = setTimeout(() => {
      setDonutFullOffset(0);
      setDonutBackOffset(-228.08);
    }, 120);

    // Animate skill bar widths
    const barTimers = SKILLS.map((skill, i) =>
      setTimeout(() => {
        setBarWidths((prev) => {
          const next = [...prev];
          next[i] = skill.width;
          return next;
        });
      }, 180 + i * 90)
    );

    return () => {
      clearTimeout(donutTimer);
      barTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Compute Donut center display based on highlight
  let centerValue = '55 / 45';
  let centerLabel = 'Frontend / Backend';
  let fullWidth = 20;
  let fullOpacity = 1;
  let backWidth = 20;
  let backOpacity = 1;

  if (highlighted === 'frontend') {
    centerValue = '55%';
    centerLabel = 'Frontend Web';
    fullWidth = 25;
    fullOpacity = 1;
    backWidth = 18;
    backOpacity = 0.35;
  } else if (highlighted === 'backend') {
    centerValue = '45%';
    centerLabel = 'Backend & ML';
    backWidth = 25;
    backOpacity = 1;
    fullWidth = 18;
    fullOpacity = 0.35;
  }

  return (
    <>
      {/* Off-White Section: Part Frontend / Part Backend & ML Interactive Donut Chart */}
      <div className="bg-offwhite border-b border-hairline py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Left List: Part Frontend */}
            <Reveal variant="left" className="md:col-span-4 text-center md:text-left">
              <h2 className="font-sans text-2xl font-bold text-heading mb-4">Part frontend</h2>
              <ul className="space-y-2.5 text-sm text-bodytext">
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('frontend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Next.js &amp; React architecture
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('frontend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  TypeScript &amp; Tailwind CSS
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('frontend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  GraphQL &amp; REST UI integrations
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('frontend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Interactive QA dashboards (FAI/Cpk)
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('frontend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Technical SEO &amp; web performance
                </li>
              </ul>
            </Reveal>

            {/* Center: Interactive SVG Donut Chart (55% / 45%) */}
            <div className="md:col-span-4 flex flex-col items-center justify-center">
              <div className="relative w-56 h-56 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
                  <circle cx="90" cy="90" r="66" fill="none" stroke="#E4E4E7" strokeWidth="20" />
                  {/* Frontend 55% (Circumference = 2 * pi * 66 = 414.69) */}
                  <circle
                    id="donut-fullstack"
                    className="donut-segment cursor-pointer"
                    cx="90"
                    cy="90"
                    r="66"
                    fill="none"
                    stroke="#18181B"
                    strokeWidth={fullWidth}
                    opacity={fullOpacity}
                    strokeDasharray="228.08 414.69"
                    strokeDashoffset={donutFullOffset}
                    onMouseEnter={() => setHighlighted('frontend')}
                    onMouseLeave={() => setHighlighted(null)}
                  />
                  {/* Backend & ML 45% */}
                  <circle
                    id="donut-backend"
                    className="donut-segment cursor-pointer"
                    cx="90"
                    cy="90"
                    r="66"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth={backWidth}
                    opacity={backOpacity}
                    strokeDasharray="186.61 414.69"
                    strokeDashoffset={donutBackOffset}
                    onMouseEnter={() => setHighlighted('backend')}
                    onMouseLeave={() => setHighlighted(null)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                  <span
                    id="donut-center-value"
                    className="font-sans text-3xl font-extrabold text-heading"
                  >
                    {centerValue}
                  </span>
                  <span id="donut-center-label" className="text-[11px] font-mono text-bodytext mt-1">
                    {centerLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right List: Part Backend & ML */}
            <Reveal variant="right" className="md:col-span-4 text-center md:text-right">
              <h2 className="font-sans text-2xl font-bold text-heading mb-4">Part backend &amp; ML</h2>
              <ul className="space-y-2.5 text-sm text-bodytext">
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('backend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Go Fiber &amp; Node.js APIs
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('backend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Hybrid SQL (PostgreSQL) &amp; MongoDB
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('backend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Prisma ORM &amp; schema modeling
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('backend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Python BiLSTM time-series forecasting
                </li>
                <li
                  className="hover:text-heading transition-colors cursor-default"
                  onMouseEnter={() => setHighlighted('backend')}
                  onMouseLeave={() => setHighlighted(null)}
                >
                  Statistical process control (Cpk)
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      {/* White Section: Random Facts & Animated Skill Bars */}
      <div className="bg-pure py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            {/* Random Facts */}
            <Reveal variant="left" className="md:col-span-5">
              <h2 className="font-sans text-2xl font-bold text-heading mb-5">Random facts</h2>
              <ul className="space-y-3 text-sm text-bodytext">
                <li className="flex items-start gap-2.5">
                  <span className="text-heading font-mono">&rarr;</span>
                  <span>I prefer writing clean database schemas before touching UI layouts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-heading font-mono">&rarr;</span>
                  <span>
                    Currently researching BiLSTM models to forecast East Java staple food prices.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-heading font-mono">&rarr;</span>
                  <span>Built a manufacturing FAI &amp; Cpk statistical recorder from scratch.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-heading font-mono">&rarr;</span>
                  <span>
                    Shipped production news portal features during my internship at PT Jawa Pos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-heading font-mono">&rarr;</span>
                  <span>
                    Minimalist desk setup enthusiast — less clutter means faster debugging.
                  </span>
                </li>
              </ul>
            </Reveal>

            {/* Technical Skill Bars */}
            <Reveal variant="right" className="md:col-span-7">
              <h2 className="font-sans text-2xl font-bold text-heading mb-6">Core engineering stack</h2>
              <div className="space-y-5">
                {SKILLS.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-mono mb-1.5">
                      <span className="text-heading font-medium">{skill.name}</span>
                      <span className="text-bodytext">{skill.width}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-offwhite border border-hairline overflow-hidden">
                      <div
                        className={`skill-bar-fill h-full rounded-full ${skill.color}`}
                        style={{ width: barWidths[i] }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
