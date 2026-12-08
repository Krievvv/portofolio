import { FileText } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface ExperienceItem {
  role: string;
  organization: string;
  period?: string;
  location: string;
  bullets: string[];
  tags: string[];
}

const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Front-End Web Developer Intern',
    organization: 'PT Jawa Pos Grup Multimedia (Zetizen.com)',
    period: 'July 2026 – October 2026',
    location: 'Surabaya',
    bullets: [
      'Developed responsive web interfaces for Zetizen.com in the IT Development division using Next.js, React, TypeScript, and Tailwind CSS.',
      'Integrated Warta CMS GraphQL APIs via generated TypeScript SDKs to streamline dynamic editorial content delivery.',
      'Maintained front-end reliability and mobile performance by passing 179 automated unit tests in Vitest and optimizing Lighthouse Mobile scores.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Vitest'],
  },
];

const ORGANIZATION_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Staff, Department of Community Service',
    organization: 'HIMA D4 Teknik Informatika, Universitas Airlangga',
    location: 'Surabaya',
    bullets: [
      'Served as Person in Charge (PIC) for HIMTI Berbagi and coordinated departmental community outreach initiatives.',
    ],
    tags: ['Community Outreach', 'Team Coordination'],
  },
  {
    role: 'Equipment & Logistics Committee — HIMTI Cares Vol 3',
    organization: 'Department of Community Service, HIMA D4 Teknik Informatika Unair',
    period: 'July 4–6, 2025',
    location: 'Desa Cepokolimo, Pacet, Mojokerto',
    bullets: [
      'Managed on-site equipment, technical gear, and logistics operations throughout the three-day digital village outreach program.',
    ],
    tags: ['Equipment & Logistics', 'Field Operations'],
  },
  {
    role: 'Equipment & Logistics Committee — TEKNOVISTAFEST',
    organization: 'HIMA Teknik Informatika, Faculty of Vocational Studies Unair',
    period: 'October 19, 2024',
    location: 'Kampus C Unair, Surabaya',
    bullets: [
      'Handled stage equipment, audiovisual setups, and venue logistics for the faculty technology festival.',
    ],
    tags: ['Equipment & Logistics', 'Event Operations'],
  },
  {
    role: 'Equipment & Logistics Committee — HIMTI Goes to Industry',
    organization: 'Department of Public Relations, HIMA D4 Teknik Informatika Unair',
    period: 'June 27, 2024',
    location: 'PT Telkom Landmark Tower, Surabaya',
    bullets: [
      'Prepared event equipment, mobility logistics, and operational supplies for the student industrial visit.',
    ],
    tags: ['Equipment & Logistics', 'Industrial Visit'],
  },
  {
    role: 'Equipment & Logistics Committee — Kuliah Tamu (AI & Cybersecurity)',
    organization: 'HIMA D4 Teknik Informatika Unair',
    period: 'April 27, 2024',
    location: 'Surabaya',
    bullets: [
      'Coordinated venue equipment, presentation hardware, and operational logistics for the guest lecture on AI and cybersecurity.',
    ],
    tags: ['Equipment & Logistics', 'Technical Setup'],
  },
];

/** Renders a minimalist 2-column editorial experience subsection separated by hairline borders. */
function ExperienceSection({
  title,
  items,
}: {
  title: string;
  items: ExperienceItem[];
}) {
  return (
    <div>
      <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-bodytext mb-6">
        {title}
      </h2>

      <div className="border-t border-neutral-200 divide-y divide-neutral-200">
        {items.map((item, idx) => (
          <Reveal key={`${item.role}-${idx}`} variant="stagger" delayMs={(idx % 6) * 100}>
            <article className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-10">
              {/* Left Column: Period & Location */}
              <div className="md:col-span-4 space-y-1">
                {item.period && (
                  <p className="text-xs sm:text-sm font-mono font-medium text-heading">
                    {item.period}
                  </p>
                )}
                <p className="text-xs font-mono text-bodytext">{item.location}</p>
              </div>

              {/* Right Column: Role, Organization, Bullets & Tags */}
              <div className="md:col-span-8">
                <h3 className="font-sans text-lg sm:text-xl font-bold text-heading tracking-tight">
                  {item.role}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-bodytext mt-1">
                  {item.organization}
                </p>

                <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-bodytext leading-relaxed list-disc pl-4 marker:text-neutral-400">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-offwhite border border-neutral-200 text-bodytext"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <section id="page-experience">
      {/* White Header */}
      <div className="bg-pure border-b border-hairline py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl enter-left">
            <h1 className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight text-heading mb-5">
              experience.
            </h1>
            <p className="text-lg text-heading font-medium leading-relaxed mb-3">
              Engineering internships, applied research, and academic credentials.
            </p>
            <p className="text-sm sm:text-base text-bodytext leading-relaxed">
              A structured look at my hands-on industry experience, undergraduate ML research,
              student leadership, and verified certifications.
            </p>
          </div>
          <div className="enter-right shrink-0">
            <a
              href="/cv-fikri-firmansyah.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-heading hover:bg-neutral-800 text-pure text-sm font-medium shadow-sm transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>View CV (PDF)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Minimalist White 2-Column Editorial Experience List */}
      <div className="bg-pure py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
          <ExperienceSection title="Work Experience" items={WORK_EXPERIENCE} />
          <ExperienceSection
            title="Organization & Committee Experience"
            items={ORGANIZATION_EXPERIENCE}
          />
        </div>
      </div>
    </section>
  );
}
