// Site-wide settings. Change values here, not in components.

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Prefixes a site path with the deploy base (for example
 * `/second-edition-website` on the temporary GitHub Pages demo, `/` on
 * Cloudflare). Use it for every internal link and asset URL.
 */
export function href(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}` || '/';
}

export const site = {
  name: 'Second Edition',
  descriptor: 'Creative strategy partners',
  area: 'Based in the San Francisco Bay Area, working remotely and locally.',
  // Until launch every page is noindex (see also public/robots.txt and
  // public/_headers). Set to false in M5.
  prelaunch: true,
  // The GitHub Pages demo can't send forms. Forms explain that and go
  // nowhere until the M3 endpoint exists on Cloudflare (D43).
  formsLive: false,
  // Set once the domain and Zoho Mail exist (M0 partner task).
  email: null as string | null,
  assessment: { label: 'Request an assessment', href: '/assessment' } satisfies NavItem,
  // Main navigation (D54): Approach and Services are homepage sections until
  // their own pages exist; Work stays hidden until a project can be published.
  nav: [
    { label: 'Approach', href: '/#approach' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/about' },
  ] satisfies NavItem[],
  // Footer navigation: everything in the main navigation plus Contact.
  footerNav: [
    { label: 'Approach', href: '/#approach' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Free assessment', href: '/assessment' },
  ] satisfies NavItem[],
  // Privacy and Accessibility pages return before launch.
  legal: [] satisfies NavItem[],
};
