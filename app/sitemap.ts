import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Schimbă cu domeniul tău oficial când îl pui live (ex: https://reznex.ro)
  const baseUrl = "https://reznex.ro"; 
  const currentDate = new Date();

  return [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0, // Pagina principală are prioritate maximă
    },
    {
      url: `${baseUrl}/articole`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9, // Indexul de articole se schimbă des, prioritate mare
    },
    {
      url: `${baseUrl}/resurse`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/biblioteca`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/despre`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5, // Paginile de utilitate/cont au prioritate mai mică pentru indexare
    },
    {
      url: `${baseUrl}/termeni`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3, // Paginile legale au prioritate minimă SEO, dar trebuie să existe
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}