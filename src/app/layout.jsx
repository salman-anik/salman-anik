import '../index.css'

export const metadata = {
  metadataBase: new URL('https://salmananik.vercel.app'),
  title: 'Salman Anik — CSE Student | AI & Data Science Portfolio',
  description:
    'Salman Anik is a Computer Science and Engineering student at East West University in Dhaka, Bangladesh, building projects in AI, Data Science, Python, SQL, and Web Development.',
  keywords: [
    'Salman Anik',
    'Salman Anik portfolio',
    'East West University CSE',
    'Data Science Bangladesh',
    'AI Developer Bangladesh',
    'Python',
    'SQL',
    'Machine Learning',
  ],
  authors: [{ name: 'Salman Anik', url: 'https://salmananik.vercel.app' }],
  creator: 'Salman Anik',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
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
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon-48.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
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
        alt: 'Salman Anik',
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
      url: 'https://salmananik.vercel.app',
      description:
        'Personal portfolio of Salman Anik — Computer Science and Engineering student at East West University focused on AI, Data Science, Python, and SQL.',
      inLanguage: 'en',
      author: {
        '@id': 'https://salmananik.vercel.app/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://salmananik.vercel.app/#person',
      name: 'Salman Anik',
      url: 'https://salmananik.vercel.app',
      image: 'https://salmananik.vercel.app/profile.jpg',
      jobTitle: 'Computer Science & Engineering Student',
      description:
        'Computer Science and Engineering student at East West University in Dhaka, Bangladesh, exploring Data Science, Machine Learning, Python, and SQL.',
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'East West University',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      knowsAbout: [
        'Data Science',
        'Machine Learning',
        'Artificial Intelligence',
        'Python',
        'SQL',
        'Web Development',
      ],
      sameAs: [
        'https://github.com/salman-anik',
        'https://www.linkedin.com/in/salman-anik-5a7015294',
        'https://www.facebook.com/salmananikAI',
        'https://www.youtube.com/@salmananik-bd',
        'https://www.quora.com/profile/Salman-Anik-2-1',
        'https://salmananik-me.blogspot.com/',
        'https://archive.org/details/@salman_anik',
      ],
    },
  ],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f5f7fb',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
