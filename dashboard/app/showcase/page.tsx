import type { Metadata } from 'next';
import ShowcaseExperience from './ShowcaseExperience';

export const metadata: Metadata = {
  title: 'WISE Defense | XR Training Showcase',
  description:
    'Explore WISE Defense training pathways, immersive XR learning, safety education, and the WISE Defense Academy.',
  openGraph: {
    title: 'WISE Defense | Train. Teach. Protect.',
    description:
      'A modern training experience built around safety, education, simulation, and readiness.',
    type: 'website',
  },
};

export default function ShowcasePage() {
  return <ShowcaseExperience />;
}
