import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME} | Freelance Web & App Developer in Malappuram`,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
    images: [{ url: "/images/elsewhere/share.webp", width: 1200, height: 630, alt: "A desktop computer in a sunlit meadow beneath a large moon" }],
  },
  twitter: { card: "summary_large_image" },
};

interface HomePageProps {
  searchParams?: Promise<{ contact?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const isContactOpen = resolvedParams?.contact === "open";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: SITE_NAME,
            },
            {
              "@type": "ProfilePage",
              "@id": `${SITE_URL}/#profile`,
              url: `${SITE_URL}/`,
              isPartOf: { "@id": `${SITE_URL}/#website` },
              mainEntity: {
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: SITE_NAME,
                alternateName: "Muhammed Rashid",
                url: `${SITE_URL}/`,
                jobTitle: "Freelance Web and App Developer",
                description: SITE_DESCRIPTION,
                sameAs: [
                  "https://github.com/rashhiee",
                  "https://www.linkedin.com/in/rashidpalathingal/",
                ],
                knowsAbout: ["Web development", "Web application development", "Shopify development"],
              },
            },
          ],
        }}
      />
      <HeroSection defaultContactOpen={isContactOpen} />
    </>
  );
}
