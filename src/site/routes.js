import { PROFILE, SITE_URL } from "./profile";
import { OST } from "../data/ost";

const PERSON_ID = `${SITE_URL}/#lunga`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PROFILE.name,
  alternateName: [PROFILE.shortName, "gitLunga"],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  jobTitle: PROFILE.jobTitle,
  worksFor: { "@type": "Organization", name: PROFILE.employer },
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pretoria", addressRegion: "Gauteng", addressCountry: "ZA" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Tshwane University of Technology" },
  knowsAbout: ["React", "Node.js", "TypeScript", "PostgreSQL", "ASP.NET Core", "React Native", "Next.js"],
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Every indexable page. The prerender step and the client both read this. */
export const ROUTES = [
  {
    path: "/",
    title: "Lunga Nhlakanipho Ntshingila | Full-stack developer in Pretoria",
    description:
      "Portfolio of Lunga Ntshingila, full-stack developer in Pretoria and sole developer of the Osizweni Soccer Tournament (OST) web app. React, Node.js, TypeScript, PostgreSQL and ASP.NET Core.",
    priority: "1.0",
    jsonLd: graph(person, {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: PROFILE.shortName,
      url: `${SITE_URL}/`,
      author: { "@id": PERSON_ID },
    }),
  },
  {
    path: "/project/ost",
    title: "Osizweni Soccer Tournament (OST) app, built by Lunga Ntshingila",
    description:
      "Lunga Ntshingila was the sole developer of the Osizweni Soccer Tournament web app: live scores, knockout bracket, squads, team sheets and match control for 32 teams.",
    priority: "0.9",
    image: "og-ost.png",
    jsonLd: graph(
      {
        "@type": "WebApplication",
        name: `OST, the ${OST.name}`,
        url: OST.url,
        applicationCategory: "SportsApplication",
        operatingSystem: "Web",
        description: OST.summary,
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
      },
      person
    ),
  },
  {
    path: "/project",
    title: "Work and projects | Lunga Ntshingila",
    description:
      "Systems and websites by Lunga Ntshingila: the OST tournament app, DOJCD Connect government procurement, a support desk, a commerce platform and client-facing sites.",
    priority: "0.8",
  },
  {
    path: "/about",
    title: "About Lunga Ntshingila | Experience, skills and achievements",
    description:
      "Lunga Nhlakanipho Ntshingila is a junior full-stack developer at Malcam ICT Solutions, a national hackathon winner and a GovTech 2025 presenter.",
    priority: "0.8",
    jsonLd: graph({ "@type": "ProfilePage", mainEntity: { "@id": PERSON_ID } }, person),
  },
  {
    path: "/resume",
    title: "Résumé | Lunga Ntshingila, full-stack developer",
    description: "Résumé of Lunga Nhlakanipho Ntshingila: experience, projects, skills and education. Download the CV as a PDF.",
    priority: "0.7",
  },
  {
    path: "/contact",
    title: "Contact Lunga Ntshingila",
    description: "Email, LinkedIn and GitHub details for Lunga Ntshingila, full-stack developer in Pretoria, South Africa.",
    priority: "0.6",
  },
  {
    path: "/studio",
    title: "Lungas Web Lab | Websites and web apps from Pretoria",
    description:
      "Lungas Web Lab builds websites, online stores and web apps for South African businesses, clubs and events. Clear prices in rand and WhatsApp support.",
    priority: "0.8",
    image: "og-studio.png",
    jsonLd: graph({
      "@type": "ProfessionalService",
      name: "Lungas Web Lab",
      url: `${SITE_URL}/studio`,
      image: `${SITE_URL}/og-studio.png`,
      areaServed: "South Africa",
      address: { "@type": "PostalAddress", addressLocality: "Pretoria", addressCountry: "ZA" },
      telephone: "+27813479054",
      priceRange: "R100 - R5000",
      founder: { "@id": PERSON_ID },
    }, person),
  },
  {
    path: "/studio/services",
    title: "Services and prices | Lungas Web Lab",
    description: "Website prices in rand: portfolio sites from R600, business sites from R1 000, online stores, fixes and monthly maintenance.",
    priority: "0.7",
    image: "og-studio.png",
  },
  {
    path: "/studio/work",
    title: "Recent builds | Lungas Web Lab",
    description: "Websites and web apps built by Lungas Web Lab, including the Osizweni Soccer Tournament system.",
    priority: "0.7",
    image: "og-studio.png",
  },
  {
    path: "/studio/process",
    title: "How a project runs | Lungas Web Lab",
    description: "From first message to launch: what happens, when it happens and what you need to provide.",
    priority: "0.5",
    image: "og-studio.png",
  },
  {
    path: "/studio/quote",
    title: "Get an estimate | Lungas Web Lab",
    description: "Build an itemised website estimate in rand and send it on WhatsApp or by email.",
    priority: "0.6",
    image: "og-studio.png",
  },
];

export const NOT_FOUND = {
  path: "/404",
  title: "Page not found | Lunga Ntshingila",
  description: "That page does not exist.",
  noindex: true,
};

const normalise = (path) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export function getMeta(pathname) {
  return ROUTES.find((r) => r.path === normalise(pathname)) || NOT_FOUND;
}

export const canonicalFor = (meta) => (meta.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`);
export const imageFor = (meta) => `${SITE_URL}/${meta.image || "og-image.png"}`;
