'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import FeaturedProjectCards from '@/components/FeaturedProjectCards';
import Reveal from '@/components/Reveal';

type ArchiveCategory = 'Full-Stack & Web' | 'Backend API' | 'Machine Learning';
type FilterOption = 'All' | ArchiveCategory | 'Backend & ML';

interface ArchiveProject {
  title: string;
  category: ArchiveCategory;
  summary: string;
  tags: string[];
  repoUrl: string;
}

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'FAI & Cpk Recorder',
    category: 'Full-Stack & Web',
    summary:
      'Industrial Quality Assurance web application for First Article Inspection with real-time Cp/Cpk statistical process control, digital caliper input workflow, and Excel export.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'BiLSTM Food Price Forecasting',
    category: 'Machine Learning',
    summary:
      'Undergraduate thesis deep learning pipeline modeling volatile daily food commodity prices (red chili, shallots, eggs) across East Java regions integrated with meteorological variables.',
    tags: ['Python', 'TensorFlow', 'BiLSTM', 'Pandas'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'Student Achievement Reporting API',
    category: 'Backend API',
    summary:
      'RESTful backend service implementing a hybrid relational and document database architecture for academic achievement verification and reporting.',
    tags: ['Go (Fiber)', 'PostgreSQL', 'MongoDB'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'CNBC Tech News Aggregator API',
    category: 'Backend API',
    summary:
      'Automated news scraping and REST API service delivering structured technology articles with topic filtering and search endpoints.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'Library Book Collection API',
    category: 'Backend API',
    summary:
      'Multi-role REST API supporting role-based access control, book catalog management, and borrowing workflows.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'Jawapos Threads Follower Tracker',
    category: 'Full-Stack & Web',
    summary:
      'Automated follower growth monitoring dashboard with historical trend visualization and Excel report generation.',
    tags: ['Python', 'Flask', 'SQLite', 'Chart.js'],
    repoUrl: 'https://github.com/Krievvv',
  },
  {
    title: 'Presence Attendance System',
    category: 'Full-Stack & Web',
    summary:
      'Collaborative web-based attendance management system built for streamlined check-in tracking and administrative reporting.',
    tags: ['Full-Stack Web', 'Database'],
    repoUrl: 'https://github.com/Krievvv',
  },
];

const FILTER_TABS: Array<'All' | ArchiveCategory> = [
  'All',
  'Full-Stack & Web',
  'Backend API',
  'Machine Learning',
];

function mapQueryCategory(rawCategory: string | null): FilterOption {
  if (!rawCategory) return 'All';
  const normalized = rawCategory.trim().toLowerCase();
  if (normalized === 'frontend' || normalized === 'full-stack & web') {
    return 'Full-Stack & Web';
  }
  if (normalized === 'backend' || normalized === 'backend api') {
    return 'Backend API';
  }
  if (normalized === 'machine learning') {
    return 'Machine Learning';
  }
  if (normalized === 'backend & ml') {
    return 'Backend & ML';
  }
  return 'All';
}

export default function PortfolioGrid() {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterOption>(() =>
    mapQueryCategory(searchParams.get('category'))
  );
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const mapped = mapQueryCategory(searchParams.get('category'));
    setActiveFilter(mapped);
  }, [searchParams]);

  const handleFilter = (category: 'All' | ArchiveCategory) => {
    if (category === activeFilter) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveFilter(category);
      setIsFading(false);
    }, 150);
  };

  const filteredArchive = ARCHIVE_PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Backend & ML') {
      return project.category === 'Backend API' || project.category === 'Machine Learning';
    }
    return project.category === activeFilter;
  });

  return (
    <section id="page-projects">
      {/* White Header */}
      <div className="bg-pure border-b border-hairline py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl enter-left">
            <h1 className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight text-heading mb-5">
              projects.
            </h1>
            <p className="text-lg text-heading font-medium leading-relaxed mb-3">
              Selected frontend interfaces, backend APIs, and machine learning experiments.
            </p>
            <p className="text-sm sm:text-base text-bodytext leading-relaxed">
              A curated showcase of flagship production builds alongside an archive of backend
              services, quality tooling, and deep learning research.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content: Minimalist White Editorial Layout */}
      <div className="bg-pure py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
          {/* SECTION 1: Featured Projects (2 Columns) */}
          <div>
            <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-bodytext mb-6">
              Featured Projects
            </h2>

            <FeaturedProjectCards />
          </div>

          {/* SECTION 2: Engineering Archive / More Projects (Compact Typography Index) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-bodytext">
                Engineering Archive
              </h2>

              {/* Simple Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => {
                  const isActive =
                    activeFilter === tab ||
                    (activeFilter === 'Backend & ML' &&
                      (tab === 'Backend API' || tab === 'Machine Learning'));

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleFilter(tab)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                        isActive
                          ? 'bg-heading text-pure'
                          : 'bg-pure text-bodytext border border-neutral-200 hover:text-heading hover:border-neutral-300'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="projects-grid"
              className={`border-t border-neutral-200 divide-y divide-neutral-200 transition-opacity duration-200 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {filteredArchive.map((project, idx) => (
                <Reveal
                  key={`${activeFilter}-${project.title}`}
                  variant="stagger"
                  delayMs={(idx % 6) * 100}
                >
                  <article className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start">
                    {/* Left Column: Category */}
                    <div className="md:col-span-3">
                      <span className="text-xs font-mono text-bodytext">{project.category}</span>
                    </div>

                    {/* Middle Column: Title & 1-line Technical Summary */}
                    <div className="md:col-span-6">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-heading tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm text-bodytext leading-relaxed mt-1.5">
                        {project.summary}
                      </p>
                    </div>

                    {/* Right Column: Tech Stack & GitHub Link */}
                    <div className="md:col-span-3 flex flex-col md:items-end gap-3 mt-1 md:mt-0">
                      <div className="flex flex-wrap md:justify-end gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-offwhite border border-neutral-200 text-bodytext"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-medium text-heading hover:underline w-fit"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
