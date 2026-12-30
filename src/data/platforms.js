// The two larger platforms built at Malcam ICT Solutions. Facts come from each
// project's own source and documentation.
import { SHOTS } from "./platformShots";

export const PLATFORMS = [
  {
    id: "dojcd-connect",
    name: "DOJCD Connect",
    accent: "teal",
    kicker: "Government procurement",
    client: "Department of Justice and Constitutional Development",
    plain: "Department staff request work devices online. Managers and finance approve each request in stages, and every step is on record.",
    role: "Owned the architecture and most features in a team of three",
    apps: [
      {
        id: "client",
        name: "Client portal",
        audience: "For department staff",
        does: "Browse the device catalogue, apply, upload documents and follow the request.",
        url: "https://client.malcam.co.za/",
        host: "client.malcam.co.za",
        image: SHOTS.dojcdClient,
      },
      {
        id: "admin",
        name: "Admin portal",
        audience: "For managers, finance and administrators",
        does: "Work through review queues, track budgets and contracts, and export reports.",
        url: "https://admin.malcam.co.za/",
        host: "admin.malcam.co.za",
        image: SHOTS.dojcdAdmin,
      },
    ],
    core: { name: "API and database", tech: "Node.js, Express and PostgreSQL" },
    journey: [
      ["Request", "A staff member picks a device and submits the application with documents."],
      ["Manager review", "Their manager approves it, sends it back or declines it."],
      ["Finance review", "Finance checks it against the budget."],
      ["Order", "The order is placed and tracked through to delivery."],
    ],
    highlights: [
      ["Deadlines that show", "Each stage has a service-level target, and late requests are flagged as they happen."],
      ["The right access for each person", "Role-based access, with sign-in through the department's directory where it is set up."],
      ["A record that holds up", "Actions are written to an audit trail together with the change they describe."],
      ["Paperwork handled", "Document uploads, generated PDFs and CSV or Excel exports."],
    ],
    mobile: "A React Native app for applicants sits alongside the web portals.",
    stack: ["Node.js", "Express", "PostgreSQL", "React", "React Native", "TypeScript"],
  },
  {
    id: "indigent-register",
    name: "Indigent Register",
    accent: "violet",
    kicker: "Municipal services",
    client: "Municipal indigent support, at Malcam ICT Solutions",
    plain: "Households apply for help with municipal bills. The municipality checks the facts, tests the income and signs off each case.",
    role: "Wrote most of the code across the API and both portals",
    apps: [
      {
        id: "applicant",
        name: "Applicant portal",
        audience: "For residents",
        does: "Apply step by step, upload documents and see where the application is.",
        url: "https://applicant.indigent.malcam.co.za/",
        host: "applicant.indigent.malcam.co.za",
        image: SHOTS.indigentApplicant,
      },
      {
        id: "admin",
        name: "Admin portal",
        audience: "For councillors and municipal officials",
        does: "Capture households, verify them, apply the means test and sign off.",
        url: "https://admin.indigent.malcam.co.za/",
        host: "admin.indigent.malcam.co.za",
        image: SHOTS.indigentAdmin,
      },
    ],
    core: { name: "API and database", tech: "Node.js, Express, Prisma and PostgreSQL" },
    journey: [
      ["Apply", "A resident applies online, or a councillor or front desk captures the household for them."],
      ["Verify", "An officer records external checks and site visits."],
      ["Means test", "Household income is measured against the municipal threshold."],
      ["Sign off", "A supervisor makes the decision and signs it."],
    ],
    highlights: [
      ["Separate hands", "Capturing, verifying and deciding are separate roles, and each step is written to an audit trail."],
      ["Less typing, fewer mistakes", "Date of birth, age and sex are worked out from the South African ID number."],
      ["Built with privacy in mind", "Consent and access to your own information are part of the product, in line with POPIA."],
      ["Beyond approval", "Service-level monitoring, yearly renewals, statistics and exports."],
    ],
    stack: ["React", "Vite", "Node.js", "Express", "Prisma", "PostgreSQL"],
  },
];

export const platformPath = (id) => `/project/${id}`;
