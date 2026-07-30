import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://reznex.ro";
  const currentDate = new Date();

  
  const lectii = [
    "cablaje",
    "condensator",
    "dioda",
    "esp32",
    "i2c",
    "microcontroller",
    "regulator",
    "releu",
    "rezistor",
    "senzordht",
    "spi",
    "tranzistor",
  ];

  const sitemapLectii = lectii.map((slug) => ({
    url: `${baseUrl}/learn/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
   
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },

   
    {
      url: `${baseUrl}/learn`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articole`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resurse`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    
    {
      url: `${baseUrl}/resurse/dictionar`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resurse/pinouts`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resurse/compare`,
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
      url: `${baseUrl}/parteneri`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

   
    {
      url: `${baseUrl}/register`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },

    
    {
      url: `${baseUrl}/termeni`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },

    
    ...sitemapLectii,
  ];
}