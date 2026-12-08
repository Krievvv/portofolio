'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-pure border-t border-hairline py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bodytext">
        <p className="font-mono">&copy; 2026 Fikri Firmansyah</p>
        {/* <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-heading transition-colors">
            about
          </Link>
          <Link href="/experience" className="hover:text-heading transition-colors">
            experience
          </Link>
          <Link href="/projects" className="hover:text-heading transition-colors">
            projects
          </Link>
          <Link href="/contact" className="hover:text-heading transition-colors">
            contact
          </Link>
        </div> */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-mono hover:text-heading transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
