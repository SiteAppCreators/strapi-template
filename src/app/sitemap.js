export default function sitemap() {
  return [
    {
      url: 'https://www.example.be',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.example.be/aanbod',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.example.be/over-ons',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.example.be/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },

    // Add more routes as needed
  ]
}