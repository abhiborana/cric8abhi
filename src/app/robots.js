export default function robots() {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: ["/"],
        disallow: [],
      },
      {
        userAgent: ["Applebot", "Bingbot"],
        disallow: [],
      },
    ],
    sitemap: "https://cric8abhi.vercel.app/sitemap.xml",
  };
}
