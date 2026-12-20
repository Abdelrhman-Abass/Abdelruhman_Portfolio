import { profile, skillGroups } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function StructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description:
      "Full-Stack Engineer with 3 years of experience building multi-tenant SaaS, async data pipelines, real-time features and AI integrations.",
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alexandria",
      addressCountry: "EG",
    },
    worksFor: {
      "@type": "Organization",
      name: "Planktor",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Damanhur University",
    },
    sameAs: [
      profile.linkedinUrl,
      profile.githubUrl,
      profile.mediumUrl,
    ],
    knowsAbout: skillGroups.flatMap((group) => group.skills),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
