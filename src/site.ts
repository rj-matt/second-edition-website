// Site-wide settings. Change values here, not in components.

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: 'Second Edition',
  descriptor: 'Digital presence studio',
  area: 'Based in the San Francisco Bay Area, working remotely.',
  // Until launch every page is noindex (see also public/robots.txt and
  // public/_headers). Set to false in M5.
  prelaunch: true,
  // Set once the domain and Zoho Mail exist (M0 partner task).
  email: null as string | null,
  assessment: { label: 'Free assessment', href: '/assessment' } satisfies NavItem,
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Accessibility', href: '/accessibility' },
  ] satisfies NavItem[],
};
