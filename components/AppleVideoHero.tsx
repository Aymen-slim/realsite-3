'use client';

import ScrubVideoHero, { type ScrubHeroStage } from '@/components/ScrubVideoHero';

const STAGES: readonly ScrubHeroStage[] = [
  {
    eyebrow: 'Private Collection',
    title: 'Residences shaped by water, light, and time.',
    copy: 'Saturn Estate curates waterfront villas, sky residences, and private estates — each chosen for architecture, setting, and the way it is lived in.',
    actions: [
      { href: '/listing', label: 'View Residences', primary: true },
      { href: '/list-your-place', label: 'List a Property', primary: false },
    ],
    range: [0, 0, 0.16, 0.28],
  },
  {
    eyebrow: 'Architecture',
    title: 'Glass, stone, and the line of the horizon.',
    copy: 'Cantilevered terraces and rooms that open to the water. Interiors composed for quiet, not spectacle.',
    range: [0.24, 0.34, 0.48, 0.58],
  },
  {
    eyebrow: 'Setting',
    title: 'Mornings that begin at the edge of the sea.',
    copy: 'Private docks, resort amenities, and an uninterrupted view — the rare kind of address that asks nothing more of you.',
    range: [0.54, 0.64, 0.76, 0.86],
  },
  {
    eyebrow: 'By Appointment',
    title: 'A residence waiting to be claimed.',
    copy: 'Arrange a private viewing, or browse the collection of homes we represent.',
    actions: [
      { href: '/listing', label: 'Explore the Collection', primary: true },
      { href: '/contact', label: 'Speak with an Advisor', primary: false },
    ],
    range: [0.82, 0.9, 1, 1.05],
  },
];

export default function AppleVideoHero() {
  return (
    <ScrubVideoHero
      desktopSrc="/videos/about-hero-scrub.mp4?v=2"
      mobileSrc="/videos/about-hero-scrub-mobile.mp4?v=2"
      posterSrc="/videos/about-hero-poster.webp?v=2"
      stages={STAGES}
      end="+=280%"
      skipLabel="Skip to residences"
    />
  );
}
