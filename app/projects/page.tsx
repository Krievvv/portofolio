import type { Metadata } from 'next';
import { Suspense } from 'react';
import PortfolioGrid from '@/components/PortfolioGrid';

export const metadata: Metadata = {
  title: 'Projects — Fikri Firmansyah',
  description: 'Selected frontend interfaces, backend APIs, and machine learning experiments.',
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-pure" />}>
      <PortfolioGrid />
    </Suspense>
  );
}
