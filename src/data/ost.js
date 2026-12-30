// Facts about the Osizweni Soccer Tournament system, taken from the public
// site and the project's own documentation.
export const OST = {
  name: "Osizweni Soccer Tournament",
  url: "https://ost-lws.netlify.app",
  host: "ost-lws.netlify.app",
  role: "Sole developer",
  summary:
    "The tournament's website and match-day system. Supporters follow scores and the knockout bracket on their phones, team managers register squads and pick team sheets, and organisers run each match from the touchline.",
  stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase (PostgreSQL)", "Netlify"],
  facts: [
    ["My role", "Sole developer: design, database, build and deployment"],
    ["Tournament", "25th edition, 32 teams, 31 knockout matches"],
    ["When", "24 to 30 December 2026"],
    ["Where", "Osizweni Stadium, Newcastle, KwaZulu-Natal"],
  ],
  audiences: [
    {
      who: "For supporters",
      note: "No account needed",
      items: [
        "Live scores and a timeline for every match",
        "Fixtures, squads, statistics and past seasons",
        "A knockout bracket that saves as a high-resolution picture",
        "Match chat and Man of the Match voting",
      ],
    },
    {
      who: "For team managers",
      note: "Signed in",
      items: [
        "Squad registration with the tournament's age rule enforced",
        "Team sheets picked on a pitch and locked before kick-off",
        "A printable PDF team sheet",
        "Their own fixtures in one place",
      ],
    },
    {
      who: "For organisers",
      note: "Signed in",
      items: [
        "The draw for 2 to 64 teams, with byes for seeds",
        "Live match control with a match clock",
        "Penalty shootouts recorded kick by kick",
        "An activity log of every staff action",
      ],
    },
  ],
  decisions: [
    {
      title: "The score is never typed in",
      body: "Scores are worked out from the goals recorded in the match. Correct an event and the score, the statistics and the bracket follow.",
    },
    {
      title: "The age rule is checked three times",
      body: "As the manager types, again on the server, and again in the database, so no single mistake lets an ineligible squad through.",
    },
    {
      title: "Supporters never sign up",
      body: "Anyone with the link can follow the tournament. Only administrators and team managers have accounts.",
    },
    {
      title: "It installs like an app",
      body: "On Android, Chrome and Edge the site can be added to the home screen with the tournament crest, and it says so plainly when there is no connection.",
    },
    {
      title: "Player details stay private",
      body: "Built around POPIA: publication consent (a guardian's for under-18s), no public access to personal details, and tools for export and erasure.",
    },
  ],
  testing:
    "1,486 database assertions and about 220 end-to-end checks. Type checking, linting, the build and the database suite run automatically on every push.",
};
