'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';
import Reveal from '@/components/Reveal';

export interface FeaturedProject {
  id: 'zetizen' | 'gendutkurus';
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  imageSrc: string;
  imageObjectClass: string;
  repoUrl?: string;
  privateBadge?: string;
}

const GENDUTKURUS_HIGHLIGHTS = [
  {
    title: 'Supabase BaaS',
    desc: 'PostgreSQL + Row Level Security, Auth & Storage',
  },
  {
    title: 'LBS & OSRM Routing',
    desc: 'Live GPS Distance & Road-Network Navigation',
  },
  {
    title: 'Smart Recommendation',
    desc: 'Interest-Based Filter & Cumulative Rating',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'zetizen',
    title: 'Zetizen Digital Media Platform',
    subtitle: 'Enterprise Editorial & Interactive Content Portal — Jawa Pos Group',
    description:
      'High-performance digital media portal for Gen-Z built with Next.js 16 (Turbopack) and React 19 using SSG/ISR across 62 routes. Features reactive local bookmarking via useSyncExternalStore, interactive quiz and live polling widgets, canonical 301 fallback routing, and automated JSON-LD/XML/RSS SEO syndication.',
    tags: ['Next.js 16', 'React 19', 'Tailwind CSS v4', 'SSG/ISR', 'GraphQL Ready', 'SEO JSON-LD'],
    imageSrc: '/images/projects/zetizen-preview.png',
    imageObjectClass: 'object-top',
    privateBadge: 'Private Repository — PT Jawa Pos Grup Multimedia',
  },
  {
    id: 'gendutkurus',
    title: 'GendutKurus — LBS Gym Discovery & Navigation',
    subtitle: 'Location-Based Mobile App with Personalized Recommendations',
    description:
      'Cross-platform Flutter mobile application backed by Supabase (PostgreSQL with Row Level Security, Auth, and Storage). Integrates real-time GPS tracking, interactive maps, OSRM road-network routing, personalized gym recommendations by fitness interests, and weighted cumulative ratings combining Google Maps and user reviews.',
    tags: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Flutter Map', 'OSRM API'],
    imageSrc: '/images/projects/gendutkurus-home.png',
    imageObjectClass: 'object-contain',
    repoUrl: 'https://github.com/nauvaljanuarta/gendutkurus',
  },
];

/** Displays a featured project screenshot via next/image with a clean minimalist fallback label on error. */
function ProjectPreviewImage({
  src,
  alt,
  objectClass,
  fallbackLabel,
}: {
  src: string;
  alt: string;
  objectClass: string;
  fallbackLabel: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-50 border border-neutral-200 mb-5">
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover ${objectClass}`}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center px-6 text-center bg-neutral-100">
          <span className="text-xs font-mono tracking-wide text-bodytext">{fallbackLabel}</span>
        </div>
      )}
    </div>
  );
}

/** Hybrid Mobile Frame + Architecture Highlights preview box for GendutKurus inside a 16:10 frame. */
function GendutKurusHybridPreview() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-50 border border-neutral-200 mb-5 px-3 py-2.5 sm:px-5 sm:py-3.5 lg:px-6 lg:py-4 flex items-center justify-center gap-3 sm:gap-5">
      {/* Left Side: Minimalist Mobile Phone Frame */}
      <div className="shrink-0 w-[84px] sm:w-[110px] md:w-[80px] lg:w-[112px] xl:w-[125px] rounded-[20px] border border-neutral-300 bg-white p-1">
        {!hasError ? (
          <Image
            src="/images/projects/gendutkurus-home.png"
            alt="GendutKurus Mobile App Home Screen"
            width={238}
            height={485}
            loading="eager"
            className="w-full h-auto rounded-[16px] object-contain"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="aspect-[9/19] w-full rounded-[16px] bg-neutral-100 flex items-center justify-center p-2 text-center">
            <span className="text-[10px] font-mono text-bodytext leading-tight">
              GendutKurus App
            </span>
          </div>
        )}
      </div>

      {/* Right Side: 3 Architecture Highlight Cards */}
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5 lg:gap-2">
        {GENDUTKURUS_HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 lg:p-2.5"
          >
            <p className="font-sans text-[11px] sm:text-xs font-bold text-heading leading-tight">
              {item.title}
            </p>
            <p className="text-[10px] sm:text-[11px] text-bodytext leading-snug mt-0.5">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Renders the 2-column minimalist white editorial grid of Featured Projects. */
export default function FeaturedProjectCards({ gridId }: { gridId?: string }) {
  return (
    <div id={gridId} className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {FEATURED_PROJECTS.map((project, idx) => (
        <Reveal key={project.id} variant="stagger" delayMs={idx * 120} className="flex">
          <article className="w-full bg-pure border border-neutral-200 p-5 sm:p-7 flex flex-col justify-between">
            <div>
              {project.id === 'gendutkurus' ? (
                <GendutKurusHybridPreview />
              ) : (
                <ProjectPreviewImage
                  src={project.imageSrc}
                  alt={project.title}
                  objectClass={project.imageObjectClass}
                  fallbackLabel={project.title}
                />
              )}

              <h3 className="font-sans text-xl sm:text-2xl font-bold text-heading tracking-tight">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-bodytext mt-1">{project.subtitle}</p>
              <p className="mt-4 text-sm sm:text-[15px] text-bodytext leading-relaxed">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-offwhite border border-neutral-200 text-bodytext"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200">
              {project.privateBadge ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-bodytext">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{project.privateBadge}</span>
                </span>
              ) : project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-heading hover:underline"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
