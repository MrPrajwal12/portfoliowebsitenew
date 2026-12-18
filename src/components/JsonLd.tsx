import { projects } from "@/data/projects";
import { site } from "@/data/site";

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/portrait.png`,
    email: site.email,
    telephone: site.phone,
    jobTitle: site.role,
    description: `${site.name} is a ${site.role} in ${site.location}. ${site.tagline}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mangaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "St Joseph Engineering College, Mangaluru",
    },
    knowsAbout: [
      "Full-stack web development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "AWS",
      "Algorithmic trading systems",
      "Salesforce",
    ],
    sameAs: [site.social.github, site.social.linkedin],
    worksFor: {
      "@type": "Organization",
      name: "Stealth Startup",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: `${site.name} · ${site.role}`,
    url: site.url,
    description: `${site.name} — ${site.role}. ${site.tagline}`,
    inLanguage: "en-IN",
    publisher: { "@id": personId },
    author: { "@id": personId },
  };

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: site.url,
    name: `${site.name} · Portfolio`,
    dateModified: "2026-12-18T10:00:00+05:30",
    mainEntity: { "@id": personId },
    about: { "@id": personId },
    isPartOf: { "@id": websiteId },
  };

  const workList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/#work`,
    name: "Selected work",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: projects.filter((p) => p.featured).length,
    itemListElement: projects
      .filter((p) => p.featured)
      .map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site.url}/work/${project.slug}`,
        name: project.title,
        description: project.subtitle,
      })),
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage, workList],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
