import { BUSINESS_INFO, INSTAGRAM_LINK, EMAIL } from "@/lib/constants";

// SKILL #57 — Schema.org structured data pentru psihologi.
// Combinație de Person + LocalBusiness + MedicalBusiness
export function getBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "MedicalBusiness", "ProfessionalService"],
        "@id": `${BUSINESS_INFO.url}/#business`,
        name: BUSINESS_INFO.name,
        legalName: BUSINESS_INFO.legalName,
        description: BUSINESS_INFO.description,
        url: BUSINESS_INFO.url,
        image: BUSINESS_INFO.image,
        priceRange: BUSINESS_INFO.priceRange,
        telephone: "+40XXXXXXXXX",
        email: EMAIL,
        sameAs: [INSTAGRAM_LINK],
        address: {
          "@type": "PostalAddress",
          addressCountry: BUSINESS_INFO.address.country,
          addressRegion: BUSINESS_INFO.address.region,
          addressLocality: BUSINESS_INFO.address.locality
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS_INFO.geo.lat,
          longitude: BUSINESS_INFO.geo.lng
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "10:00",
            closes: "18:00"
          }
        ],
        medicalSpecialty: ["Psychology", "SexualMedicine"],
        availableService: BUSINESS_INFO.specialties.map((s) => ({
          "@type": "MedicalTherapy",
          name: s
        }))
      },
      {
        "@type": "Person",
        "@id": `${BUSINESS_INFO.url}/#person`,
        name: "Gabriela Dumitru",
        jobTitle: "Psiholog Clinician & Sexolog",
        worksFor: { "@id": `${BUSINESS_INFO.url}/#business` },
        image: BUSINESS_INFO.image,
        url: BUSINESS_INFO.url,
        sameAs: [INSTAGRAM_LINK],
        knowsAbout: BUSINESS_INFO.specialties
      }
    ]
  };
}
