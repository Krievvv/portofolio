'use client';

import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="resume-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-heading/45 backdrop-blur-sm p-4 sm:p-6"
    >
      <div
        id="resume-print-area"
        className="bg-pure rounded-2xl border border-hairline max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-xl relative"
      >
        <div className="no-print flex items-center justify-between pb-4 mb-6 border-b border-hairline">
          <span className="text-xs font-mono text-bodytext">Curriculum Vitae Preview</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-heading text-pure text-xs font-mono hover:bg-neutral-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-lg text-bodytext hover:text-heading hover:bg-offwhite"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <div className="border-b border-hairline pb-4">
            <h2 className="font-sans text-2xl font-extrabold text-heading">Fikri Firmansyah</h2>
            <p className="text-bodytext mt-1">
              Frontend, Backend &amp; Machine Learning Software Engineer &bull; Surabaya, Indonesia
            </p>
            <p className="text-xs font-mono text-bodytext mt-1">
              github.com/Krievvv &bull; fikri.firmansyah@example.com
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-heading mb-2">
              Experience
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between font-semibold text-heading">
                  <span>Frontend Engineer Intern — PT Jawa Pos (Zetizen)</span>
                  <span className="text-xs font-mono text-bodytext">Surabaya</span>
                </div>
                <p className="text-bodytext text-xs mt-1">
                  Engineered responsive editorial pages using Next.js and GraphQL, optimizing
                  technical SEO and reader engagement.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-heading">
                  <span>ML Time-Series Researcher — Universitas Airlangga</span>
                  <span className="text-xs font-mono text-bodytext">Thesis</span>
                </div>
                <p className="text-bodytext text-xs mt-1">
                  Developed BiLSTM neural network forecasting models for staple food commodity
                  prices with systematic error evaluation.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-heading mb-2">
              Key Projects
            </h3>
            <ul className="space-y-1.5 text-xs text-bodytext list-disc pl-5">
              <li>
                <strong className="text-heading">FAI &amp; Cpk Recorder:</strong> Next.js,
                TypeScript, Prisma, PostgreSQL statistical inspection suite.
              </li>
              <li>
                <strong className="text-heading">Student Achievement API:</strong> Go Fiber backend
                with hybrid PostgreSQL &amp; MongoDB architecture.
              </li>
              <li>
                <strong className="text-heading">News Aggregator API:</strong> High-throughput
                Node.js/Express aggregation pipeline.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-heading mb-2">
              Education &amp; Stack
            </h3>
            <p className="text-xs text-bodytext">
              <strong className="text-heading">Universitas Airlangga (UNAIR)</strong> — D4
              Informatics Engineering (Applied Bachelor&apos;s)
            </p>
            <p className="text-xs font-mono text-bodytext mt-1.5">
              Next.js, React, TypeScript, Go Fiber, Node.js, PostgreSQL, MongoDB, Prisma, Python,
              BiLSTM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
