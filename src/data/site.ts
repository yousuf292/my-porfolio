/**
 * Single source of truth for brand copy and contact details.
 * Nothing here is invented — only text supplied by Yousuf.
 */
export const site = {
  name: 'YOUSUF VISION',
  handle: 'YOUSUF_EDITOR',
  tagline: 'CREATE. LEARN. BUILD.',
  heroLine: 'I turn ideas into digital experiences through technology, creativity, and experimentation.',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'universe', label: 'Skills' },
    { id: 'work', label: 'Work' },
    { id: 'showreel', label: 'Showreel' },
    { id: 'process', label: 'Process' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ],
  /**
   * Add real links here when you have them, e.g.
   *   { label: 'Instagram', href: 'https://instagram.com/…' }
   * Only entries in this list are ever rendered — no placeholder links.
   */
  socials: [] as { label: string; href: string }[],
  /** Public email address. Leave empty until you want one shown on the site. */
  email: '',
}

