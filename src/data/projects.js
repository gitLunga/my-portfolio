import supportDesk from "../Assets/sites/support-desk.webp";
import nino from "../Assets/sites/nino.webp";
import phantom from "../Assets/sites/phantom.webp";
import djmega from "../Assets/sites/djmega.webp";
import rvb from "../Assets/sites/rvb.webp";
import { SHOTS } from "./platformShots";

/** Further systems, shown after OST and the two platforms in platforms.js. */
export const SYSTEMS = [
  {
    id: "broadcastly",
    name: "Broadcastly",
    context: "Pitched and exhibited at SITA GovTech 2025",
    role: "Developed with Malcam Solution, and presented on stage",
    summary:
      "A WhatsApp-powered communication platform for South African municipalities, using mobile-first messaging for public service delivery and citizen engagement.",
    stack: [],
  },
  {
    id: "support-desk",
    name: "Technical Support Logging System",
    context: "Internship project at ICEP",
    role: "Full-stack developer",
    summary:
      "Support ticketing with a status workflow from pending to resolved, service-level monitoring, live chat on each issue, technician collaboration, QR code form filling and user feedback.",
    stack: ["React", "ASP.NET Core", "SQL Server", "Entity Framework"],
    image: { src: supportDesk, width: 1200, height: 522, alt: "Home page of the technical support logging system" },
  },
  {
    id: "commerce",
    name: "Malcam Commerce Platform",
    context: "In progress",
    role: "Developer",
    summary:
      "A multi-tenant e-commerce product. Each business gets an isolated storefront, catalogue, staff and customers, resolved by subdomain, with its own sign-in and atomic stock deduction.",
    stack: ["TypeScript", "Express", "React", "Prisma", "PostgreSQL"],
  },
  {
    id: "farmora",
    name: "Farmora",
    context: "Winner, MICT SETA National Skills Challenge Hackathon, 2025",
    role: "One of a seven-person, cross-institution team",
    summary: "An agricultural technology solution built during the national hackathon.",
    stack: [],
  },
];

/** Public-facing websites with screenshots. */
export const WEBSITES = [
  {
    id: "creesto",
    name: "Creesto",
    kind: "Artist site with releases, gallery and booking",
    stack: ["Next.js", "React", "Tailwind CSS"],
    url: "https://sh-creesto.netlify.app/",
    host: "sh-creesto.netlify.app",
    image: SHOTS.creesto,
  },
  {
    id: "nino",
    name: "Nino Services",
    kind: "Online store with WhatsApp ordering",
    stack: ["TypeScript", "React"],
    url: "https://nino-services-store.netlify.app",
    host: "nino-services-store.netlify.app",
    source: "https://github.com/gitLunga/nino-services-store",
    image: { src: nino, width: 1200, height: 575 },
  },
  {
    id: "phantom",
    name: "The Phantom Clothing",
    kind: "Clothing store with WhatsApp checkout",
    stack: ["React", "Redux"],
    url: "https://thephantomclothing.netlify.app",
    host: "thephantomclothing.netlify.app",
    image: { src: phantom, width: 1084, height: 469, position: "left top" },
  },
  {
    id: "djmega",
    name: "DJ Meg@",
    kind: "Artist site with mixes and booking",
    stack: ["React", "TypeScript"],
    url: "https://djmega-portfolio.netlify.app",
    host: "djmega-portfolio.netlify.app",
    image: { src: djmega, width: 1200, height: 559 },
  },
  {
    id: "rvb",
    name: "RVB Grvphics",
    kind: "Design studio site with a work gallery",
    stack: ["React", "Redux"],
    url: "https://rvbber-services.netlify.app/",
    host: "rvbber-services.netlify.app",
    image: { src: rvb, width: 1200, height: 517 },
  },
];

/** Earlier work, listed without screenshots. */
export const EARLIER = [
  {
    name: "Tshwane Find",
    summary: "Facility booking with multiple payment methods and augmented reality features.",
    source: "https://github.com/KISMETtakk/TshwaneFind",
  },
  {
    name: "Hotel Booking System",
    summary: "Room browsing, reservations and role-based access.",
    source: "https://github.com/gitLunga/Hotel-Booking-System",
  },
  {
    name: "Basic e-commerce app",
    summary: "Product categories, shopping cart and card payment.",
  },
];
