import { business, serviceAreas } from "./content";

export const SITE_URL = "https://www.profasthvac.com"; // [PH]

/** LocalBusiness (HVACBusiness) JSON-LD for the site root. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: business.name,
    image: `${SITE_URL}/opengraph-image`,
    "@id": SITE_URL,
    url: SITE_URL,
    telephone: business.phone,
    email: business.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.3459, // [PH] Marlborough approx
      longitude: -71.5523, // [PH]
    },
    areaServed: serviceAreas.map((town) => ({
      "@type": "City",
      name: `${town}, MA`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: business.reviewCount,
    },
  };
}
