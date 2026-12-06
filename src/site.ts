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
  assessment: { label: 'Free assessment', href: '/assessment' } satisfies NavItem,
  // Only pages that exist. Services and Work return once they're written.
  nav: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  // Privacy and Accessibility pages return before launch.
  legal: [] satisfies NavItem[],
};
