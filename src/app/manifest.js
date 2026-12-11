export default function manifest() {
  return {
    name: 'Salman Anik — CSE, AI & Data Science Portfolio',
    short_name: 'Salman Anik',
    description:
      'Portfolio of Salman Anik — Computer Science and Engineering student at East West University focused on AI, Data Science, Python, and SQL.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f7fb',
    theme_color: '#111111',
    icons: [
      {
        src: '/icon-48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/icon-96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
