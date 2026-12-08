import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroSplit from '@/components/HeroSplit';
import FeaturedProjectCards from '@/components/FeaturedProjectCards';

export default function Home() {
  return (
    <>
      <HeroSplit />

      {/* SECTION: SOME OF MY LATEST WORK (2 Featured Projects) */}
      <div className="bg-pure py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px bg-neutral-200 flex-1"></div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-bodytext text-center">
              Some of my latest work
            </h3>
            <div className="h-px bg-neutral-200 flex-1"></div>
          </div>

          <FeaturedProjectCards gridId="home-projects-grid" />

          <div className="text-center mt-11">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-neutral-300 hover:border-neutral-900 text-sm font-medium text-heading transition-colors"
            >
              <span>View all 9 projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
