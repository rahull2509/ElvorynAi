export interface NavLinkItem {
  label: string;
  to: string;
}

export interface FooterGroup {
  id: 'product' | 'solutions' | 'resources' | 'company';
  title: string;
  links: NavLinkItem[];
}

export const SITE_URL = 'https://elvorynai.vercel.app';
export const SITE_NAME = 'ElvorynAi';

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    id: 'product',
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Integrations', to: '/integrations' },
      { label: 'Changelog', to: '/changelog' },
      { label: 'Get Started', to: '/get-started' },
    ],
  },
  {
    id: 'solutions',
    title: 'Solutions',
    links: [
      { label: 'For Developers', to: '/solutions/developers' },
      { label: 'For Startups', to: '/solutions/startups' },
      { label: 'For IT Agencies', to: '/solutions/it-agencies' },
      { label: 'For Product Teams', to: '/solutions/product-teams' },
      { label: 'For Enterprises', to: '/solutions/enterprises' },
    ],
  },
  {
    id: 'resources',
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/docs' },
      { label: 'Tutorials', to: '/tutorials' },
      { label: 'API Reference', to: '/api-reference' },
      { label: 'Blog', to: '/blog' },
      { label: 'FAQs', to: '/faqs' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Careers', to: '/careers' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
];

export const MARKETING_NAV_LINKS: NavLinkItem[] = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Solutions', to: '/solutions/developers' },
  { label: 'Docs', to: '/docs' },
  { label: 'Blog', to: '/blog' },
];
