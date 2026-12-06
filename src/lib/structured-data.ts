import {
  SITE,
  absoluteUrl,
  postcodeFromAddress,
  streetAddress,
  type SiteSettingsData,
} from "@/config/site";
import type { PublicReview, PublicService } from "@/lib/content";

function postalAddress(settings: SiteSettingsData) {
  return {
    "@type": "PostalAddress",
    streetAddress: streetAddress(settings),
    addressLocality: SITE.city,
    postalCode: postcodeFromAddress(settings.addressLine),
    addressCountry: SITE.country,
  };
}

function aggregateRating(stats: { average: number; count: number }) {
  if (!stats.count || !stats.average) return undefined;
  return {
    "@type": "AggregateRating",
    ratingValue: stats.average,
    reviewCount: stats.count,
    bestRating: 5,
    worstRating: 1,
  };
}

export function localBusinessSchema(
  settings: SiteSettingsData,
  services: PublicService[],
  stats: { average: number; count: number },
  reviews: PublicReview[] = [],
) {
  const serviceList = services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}`),
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": ["Electrician", "LocalBusiness"],
    "@id": absoluteUrl("/#business"),
    name: settings.brandName,
    legalName: settings.legalName,
    url: SITE.url,
    logo: absoluteUrl("/images/instant-services-247-logo.png"),
    image: absoluteUrl("/images/london-emergency-electricians-hero.png"),
    description:
      "24/7 emergency electricians in London providing urgent electrical repairs, rewiring, consumer unit replacement and landlord EICR certificates.",
    telephone: settings.phonePrimary,
    email: settings.email,
    address: postalAddress(settings),
    areaServed: settings.serviceAreas.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    priceRange: "££",
    currenciesAccepted: "GBP",
    paymentAccepted: "Cash, Bank Transfer, Card",
    sameAs: [SITE.social.twitter, SITE.social.googleMaps],
    aggregateRating: aggregateRating(stats),
    review: reviews.slice(0, 5).map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.authorName },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
      },
      reviewBody: review.comment,
      datePublished: review.createdAt.toISOString().slice(0, 10),
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical services in London",
      itemListElement: serviceList,
    },
  };
}

export function serviceSchema(
  service: PublicService,
  settings: SiteSettingsData,
  stats: { average: number; count: number },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/services/${service.slug}#service`),
    name: service.title,
    serviceType: service.title,
    description: service.shortSummary,
    url: absoluteUrl(`/services/${service.slug}`),
    image: absoluteUrl(service.imageUrl),
    category: service.category === "emergency" ? "Emergency electrical service" : "Electrical service",
    provider: {
      "@type": ["Electrician", "LocalBusiness"],
      "@id": absoluteUrl("/#business"),
      name: settings.brandName,
      legalName: settings.legalName,
      telephone: settings.phonePrimary,
      email: settings.email,
      url: SITE.url,
      address: postalAddress(settings),
    },
    areaServed: settings.serviceAreas.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    aggregateRating: aggregateRating(stats),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
