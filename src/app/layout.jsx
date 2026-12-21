import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import '../index.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://salmananik.vercel.app'),
  applicationName: 'Salman Anik Portfolio',
  title: {
    default: 'Salman Anik — CSE Student | AI & Data Science Portfolio',
    template: '%s | Salman Anik',
  },
  description:
    'Salman Anik is a Computer Science and Engineering student at East West University in Dhaka, Bangladesh, building projects in AI, Data Science, Python, SQL, Android, 3D WebGL, and Web Development.',
  keywords: [
    'Salman Anik',
    'Salman Anik portfolio',
    'Salman Anik EWU',
    'Salman Anik GitHub',
    'East West University CSE',
    'Data Science Bangladesh',
    'AI Developer Bangladesh',
    'Bangladesh Biggest Public Database',
    'Bangladesh Biggest eBook Library',
    'AnaPharm',
    'AnaBook',
    'Python',
    'SQL',
    'Machine Learning',
    'Next.js',
    'Three.js',
  ],
  authors: [{ name: 'Salman Anik', url: 'https://salmananik.vercel.app' }],
  creator: 'Salman Anik',
  publisher: 'Salman Anik',
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/icon-48.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'profile',
    firstName: 'Salman',
    lastName: 'Anik',
    username: 'salman-anik',
    locale: 'en_US',
    url: 'https://salmananik.vercel.app',
    siteName: 'Salman Anik',
    title: 'Salman Anik — Computer Science, AI & Data Science Portfolio',
    description:
      'CSE student at East West University in Dhaka, building practical projects in AI, Data Science, Python, SQL, and interactive web applications.',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Salman Anik — Computer Science & Data Science Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salman Anik — Computer Science, AI & Data Science Portfolio',
    description:
      'CSE student at East West University in Dhaka, building practical projects in AI, Data Science, Python, SQL, and web development.',
    images: ['/profile.jpg'],
  },
  verification: {
    google: 'an8rV3cmmY3A4FEYYgX4TbErkZP5C_EiZTJ_-p4waC4',
  },
}

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://salmananik.vercel.app/#website',
      name: 'Salman Anik',
      alternateName: 'Salman Anik Portfolio',
      url: 'https://salmananik.vercel.app',
      description:
        'Personal portfolio of Salman Anik — Computer Science and Engineering student at East West University focused on AI, Data Science, Python, and SQL.',
      inLanguage: 'en',
      publisher: {
        '@id': 'https://salmananik.vercel.app/#person',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://salmananik.vercel.app/#profilepage',
      url: 'https://salmananik.vercel.app',
      name: 'Salman Anik — CSE Student | AI & Data Science Portfolio',
      isPartOf: {
        '@id': 'https://salmananik.vercel.app/#website',
      },
      mainEntity: {
        '@id': 'https://salmananik.vercel.app/#person',
      },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': 'https://salmananik.vercel.app/#person',
      name: 'Salman Anik',
      alternateName: ['salman-anik', 'Salman Anik EWU'],
      url: 'https://salmananik.vercel.app',
      email: 'mailto:salmananik.bd@gmail.com',
      image: {
        '@type': 'ImageObject',
        url: 'https://salmananik.vercel.app/profile.jpg',
        width: 800,
        height: 800,
      },
      jobTitle: 'Computer Science & Engineering Student',
      description:
        'Computer Science and Engineering student at East West University in Dhaka, Bangladesh, exploring Data Science, Machine Learning, Python, SQL, and Web Development.',
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'East West University',
        url: 'https://www.ewubd.edu/',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      nationality: {
        '@type': 'Country',
        name: 'Bangladesh',
      },
      knowsAbout: [
        'Data Science',
        'Machine Learning',
        'Artificial Intelligence',
        'Python',
        'SQL',
        'Data Analytics',
        'Web Development',
        'Next.js',
        'React',
        'Three.js',
        'WebGL',
        'Android Development',
      ],
      sameAs: [
        'https://github.com/salman-anik',
        'https://www.linkedin.com/in/salman-anik-5a7015294',
        'https://www.facebook.com/iamsalmananik',
        'https://archive.org/details/@salman_anik',
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://salmananik.vercel.app/#projects',
      name: 'Featured Projects by Salman Anik',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnaPharm',
          description: 'Offline-first Android & Web anatomy and pharmacology reference app.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'AnaBook',
          description: 'Offline-capable digital reading and library Android & Web application.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Bangladesh Biggest Public Database',
          url: 'https://github.com/salman-anik/Bangladesh-Biggest-Public-Database',
          description: 'Categorized open datasets for Bangladesh (JSON/CSV/GeoJSON).',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Bangladesh Biggest eBook Library',
          url: 'https://github.com/salman-anik/Bangladesh-Biggest-eBook-Library',
          description: 'Bangla and English PDF/EPUB digital library across 25 categories.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Albartross SA',
          url: 'https://github.com/salman-anik/Albartross-SA',
          description: 'Interactive Next.js 3D Albatross Explorer built with WebGL.',
        },
      ],
    },
  ],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0c10' },
  ],
}

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('salman-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.dataset.theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.dataset.theme = 'dark';
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
