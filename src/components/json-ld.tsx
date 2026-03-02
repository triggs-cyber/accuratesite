import { businessDetails } from "@/config/business";

export function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        "name": businessDetails.name,
        "alternateName": "Accurate Auto",
        "image": "https://accurateautorepairmissoula.com/images/logo.png",
        "@id": "https://accurateautorepairmissoula.com",
        "url": "https://accurateautorepairmissoula.com",
        "telephone": businessDetails.phone,
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "5500 Momont Rd",
            "addressLocality": "Missoula",
            "addressRegion": "MT",
            "postalCode": "59808",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 46.9038,
            "longitude": -114.0664
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                ],
                "opens": "08:00",
                "closes": "17:00"
            }
        ],
        "hasMap": businessDetails.googleMapsUrl,
        "sameAs": [
            "https://www.facebook.com/AccurateAutoRepairMissoula",
            "https://www.google.com/maps?cid=5500MomontRd"
        ]
    };

    return (
        <script
            type="application/ld+json"
            id="structured-data"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
