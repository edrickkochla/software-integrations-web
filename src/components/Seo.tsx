import { Helmet } from "react-helmet-async";
import { company } from "../data/site";

const SITE_URL = "https://www.softwareintegrations.co.za";
const DEFAULT_OG = `${SITE_URL}/og-cover.jpg`;

type Props = {
  title: string;
  description: string;
  /** Path the page lives at, e.g. "/services". Used for the canonical URL. */
  path?: string;
  /** Optional keyword list appended to the meta keywords tag. */
  keywords?: string[];
};

/**
 * Per-page SEO: title, meta description, canonical URL, Open Graph + Twitter
 * cards. Keywords lean on local + service phrases for Cape Town search intent.
 */
export default function Seo({ title, description, path = "/", keywords }: Props) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Software Integrations`;
  const baseKeywords = [
    "software development Cape Town",
    "software company Cape Town",
    "systems integration South Africa",
    "custom software development",
    "app development Cape Town",
  ];
  const allKeywords = [...new Set([...(keywords ?? []), ...baseKeywords])];

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Software Integrations",
    description:
      "Cape Town software studio building custom software, systems integration, mobile apps and AI.",
    url: SITE_URL,
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: "Cape Town",
      addressCountry: "ZA",
    },
    areaServed: ["South Africa", "United Kingdom", "United Arab Emirates", "United States"],
    knowsAbout: [
      "Custom software development",
      "Systems integration",
      "Mobile app development",
      "Artificial intelligence",
      "Cloud and DevOps",
    ],
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={allKeywords.join(", ")} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Software Integrations" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_OG} />
      <meta property="og:locale" content="en_ZA" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_OG} />

      {/* Local business structured data — emitted once, on the home page */}
      {path === "/" && (
        <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
      )}
    </Helmet>
  );
}
