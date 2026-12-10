import { SITE, SITE_URL } from "@/lib/site";

// app/page.tsx-এর ভেতরে <ProductJsonLd /> বসান
export default function ProductJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "পাইওনিয়ার P3355 হাইব্রিড ভুট্টা বীজ (২ কেজি)",
    description: SITE.description,
    brand: { "@type": "Brand", name: "Pioneer" },
    image: `${SITE_URL}${SITE.image}`,
    category: "ভুট্টা বীজ",
    offers: {
      "@type": "Offer",
      url: SITE_URL,
      priceCurrency: SITE.currency,
      price: SITE.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}