export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://salmananik.vercel.app/sitemap.xml',
    host: 'https://salmananik.vercel.app',
  }
}
