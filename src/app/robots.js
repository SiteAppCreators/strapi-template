export default function robots() {
  return {
    rules: {
      userAgent: '*',
      disallow: ['/privacybeleid', '/algemene-voorwaarden'],
    },
    sitemap: 'https://www.example.be/sitemap.xml', //replace with actual sitemap URL
  }
}