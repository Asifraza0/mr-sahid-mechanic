export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Mr Sahid Mechanic - Daman 24x7 Vehicle Electrical Service",
    description:
      "Professional on-road vehicle electrical repair and breakdown services in Daman, Vapi, Silvassa and nearby areas.",
    url: "https://mrsahidmechanic.com",
    telephone: "+916201410213",
    email: "mrsahidmechanic@gmail.com",
    priceRange: "$$",
    openingHours: "Mo-Su 00:00-24:00",
    areaServed: [
      {
        "@type": "City",
        name: "Daman",
      },
      {
        "@type": "City",
        name: "Vapi",
      },
      {
        "@type": "City",
        name: "Silvassa",
      },
      {
        "@type": "State",
        name: "Dadra and Nagar Haveli and Daman and Diu",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Daman",
      addressRegion: "Daman and Diu",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "20.3974",
      longitude: "72.8328",
    },
    serviceType: [
      "Truck Electrical Repair",
      "Car Electrical Repair",
      "Bus Electrical Service",
      "Battery Replacement",
      "Alternator Repair",
      "Self Motor Repair",
      "Wiring and Fault Diagnosis",
      "Emergency Breakdown Service",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vehicle Electrical Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Truck Electrical Repair",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Car Electrical Repair",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Battery Service",
          },
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "50",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://mrsahidmechanic.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://mrsahidmechanic.com/services/",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}