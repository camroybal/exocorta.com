export const SITE = {
  name: 'Exocorta',
  url: 'https://exocorta.com',
  title: 'Exocorta — American AI research lab',
  description:
    'Exocorta is an American independent AI research lab working on next-generation post-tensor models, physics-first bio-model replication, and ultra-compact designs.',
  country: 'US',
  originLabel: 'United States',
  statusLabel: 'Active research',
} as const;

export const NAV = [
  { href: '/#thesis', label: 'Thesis' },
  { href: '/#domains', label: 'Domains' },
  { href: '/#posture', label: 'Posture' },
] as const;

// add real profile URLs here; links appear in the footer and JSON-LD
export const SOCIALS: { label: string; href: string }[] = [];
