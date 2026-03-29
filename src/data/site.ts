export interface NavItem {
  label: string;
  href: string;
}

export interface ManifestItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const launchDate = '2026-08-14T15:00:00Z';
const countdownOrigin = '2026-03-28T15:00:00Z';

export const site = {
  name: 'Pulseframe',
  legalName: 'Pulseframe Launch Preview',
  url: 'https://pulseframe.example',
  description:
    'A release-ready Astro coming soon page with an honest countdown, animated SVG signal clock, and machine-readable launch status.',
  email: 'launch@pulseframe.example',
  socialImage: '/og-pulseframe.svg',
  launchDate,
  countdownOrigin,
  timezoneLabel: 'UTC',
  loopParam: 'loop',
  launchLabel: 'Private release window',
  launchDisplay: '14 August 2026, 15:00 UTC',
  primaryCta: {
    label: 'Join waitlist',
    href: 'mailto:launch@pulseframe.example?subject=Pulseframe%20waitlist'
  },
  secondaryCta: {
    label: 'Read manifest',
    href: '#manifest'
  },
  nav: [
    { label: 'Manifest', href: '#manifest' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Status feed', href: '/launch-status.json' }
  ] satisfies NavItem[],
  heroTitle: 'Coming soon, with a countdown that actually tells the truth.',
  heroCopy:
    'Pulseframe keeps the launch page honest: one release clock, one status feed, and one animated signal scene that shows momentum without pretending the product is already live.',
  heroNote:
    'The public page stays focused on one exact launch window, while the status feed and structured data keep the same release signal consistent across previews and search.',
  manifest: [
    {
      title: 'Release window stays explicit',
      description:
        'The page publishes one precise launch timestamp and keeps it visible in both human copy and structured metadata.'
    },
    {
      title: 'Status feed stays crawlable',
      description:
        'A dedicated /launch-status.json endpoint exposes the same release state for tooling, previews, and machine-readable indexing.'
    },
    {
      title: 'Motion stays purposeful',
      description:
        'The SVG signal clock adds movement and depth without forcing heavy runtime libraries or fake app screens.'
    }
  ] satisfies ManifestItem[],
  faq: [
    {
      question: 'Why index a coming-soon page before launch?',
      answer:
        'Because a real launch page can publish canonical metadata, release timing, and machine-readable status before the full product ships.'
    },
    {
      question: 'Does the countdown keep running after zero?',
      answer:
        'In production it stops at zero. During development, the optional loop query parameter can shift the target forward by the original interval for endless QA demos.'
    },
    {
      question: 'Where should release updates live?',
      answer:
        'The page itself keeps the primary message short, while the launch-status.json feed provides a consistent place for downstream tools and previews to read the same state.'
    }
  ] satisfies FaqItem[]
} as const;

export const countdownDurationMs =
  new Date(site.launchDate).getTime() - new Date(site.countdownOrigin).getTime();

export const statusPayload = {
  product: site.name,
  status: 'scheduled',
  launchLabel: site.launchLabel,
  launchDate: site.launchDate,
  launchDisplay: site.launchDisplay,
  timezone: site.timezoneLabel,
  countdownOrigin: site.countdownOrigin,
  countdownDurationMs,
  loopQueryParam: site.loopParam,
  productionStopsAtZero: true,
  waitlistEmail: site.email,
  canonicalPage: '/',
  canonicalFeed: '/launch-status.json'
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
