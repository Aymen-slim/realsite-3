'use client';

import ScrubVideoHero, { type ScrubHeroStage } from '@/components/ScrubVideoHero';

const STAGES: readonly ScrubHeroStage[] = [
  {
    eyebrow: 'The Practice',
    title: 'We build addresses that outlast a market cycle.',
    copy: 'Saturn Estate is an advisory and development studio for waterfront architecture — rigorous in craft, quiet in presentation.',
    actions: [
      { href: '/listing', label: 'View Residences', primary: true },
      { href: '/contact', label: 'Meet the Advisors', primary: false },
    ],
    range: [0, 0, 0.16, 0.28],
  },
  {
    eyebrow: 'Engineering',
    title: 'Structure first. Then the view.',
    copy: 'From deep-water foundations to glass that holds an entire horizon — we treat the building as an instrument, not a backdrop.',
    range: [0.24, 0.34, 0.48, 0.58],
  },
  {
    eyebrow: 'Stewardship',
    title: 'Luxury that does not exhaust the site.',
    copy: 'Biophilic materials, quieter energy systems, and rooms that borrow light from the water rather than compete with it.',
    range: [0.54, 0.64, 0.76, 0.86],
  },
  {
    eyebrow: 'Partnership',
    title: 'An advisor, not a listing mill.',
    copy: 'A decade of private acquisitions. One standard: the home should still feel inevitable ten years from now.',
    actions: [
      { href: '/listing', label: 'Explore Properties', primary: true },
      { href: '/contact', label: 'Begin a Conversation', primary: false },
    ],
    range: [0.82, 0.9, 1, 1.05],
  },
];

export default function AboutVideoHero() {
  return (
    <ScrubVideoHero
      desktopSrc="/videos/hero-scrub.mp4?v=2"
      mobileSrc="/videos/hero-scrub-mobile.mp4?v=2"
      posterSrc="/videos/hero-poster.webp?v=2"
      stages={STAGES}
      end="+=280%"
      skipLabel="Skip to studio"
    />
  );
}
