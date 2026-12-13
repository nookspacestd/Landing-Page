import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nookspace.my.id'),
  title: 'Nookspace | Graphic & Brand Identity Portfolio by Mustofa Affani',
  description:
    'Royal Editorial Minimalism graphic design portfolio showcasing Brand Identity, 3x3 Social Media Systems, Packaging, and Promotional Posters by Mustofa Affani.',
  openGraph: {
    title: 'Nookspace | Graphic & Brand Identity Portfolio',
    description:
      'Selected visual identity systems, social media 3x3 campaigns, and promotional poster design by Mustofa Affani.',
    url: 'https://www.nookspace.my.id',
    siteName: 'Nookspace',
    type: 'website',
    images: [
      {
        url: '/assets/hero/hero-featured.webp',
        width: 1920,
        height: 1344,
        alt: 'Nookspace Brand Identity Portfolio Showcase'
      }
    ]
  }
};

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem('nookspace-theme');
    const theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch {}
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={plusJakartaSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
