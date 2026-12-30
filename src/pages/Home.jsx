import React from "react";
import { Link } from "react-router-dom";
import photo from "../Assets/lunga-ntshingila.webp";
import { PROFILE } from "../site/profile";
import { OST } from "../data/ost";
import { SYSTEMS } from "../data/projects";
import Bracket from "../components/Bracket";
import ExternalLink from "../components/ExternalLink";
import ProjectEntry from "../components/ProjectEntry";
import SiteGrid from "../components/SiteGrid";
import Milestones from "../components/Milestones";
import SocialLinks from "../components/SocialLinks";

export default function Home() {
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-name">
        <div>
          <h1 id="hero-name">Lunga Nhlakanipho Ntshingila</h1>
          <p className="lead">
            Full-stack developer in Pretoria. I build web and mobile systems people depend on: a soccer tournament's
            match-day platform, a government procurement workflow and a support desk with service-level tracking.
          </p>
          <div className="actions">
            <Link to="/project/ost" className="btn btn-primary">
              Read the OST case study
            </Link>
            <a href={`${import.meta.env.BASE_URL}${PROFILE.cvFile}`} className="btn btn-secondary" download>
              Download CV
            </a>
          </div>
          <SocialLinks labels />
        </div>
        <figure className="portrait">
          <img src={photo} width="700" height="819" alt={PROFILE.name} fetchpriority="high" />
          <figcaption>
            {PROFILE.jobTitle} at {PROFILE.employer}
          </figcaption>
        </figure>
      </section>

      <section className="band" aria-labelledby="ost-heading">
        <div className="wrap">
          <div className="band-head">
            <h2 id="ost-heading">{OST.name}</h2>
            <p>
              I was the sole developer of the tournament's website and match-day system. It was built for the 25th edition: 32
              teams, 24 to 30 December 2026, in Newcastle, KwaZulu-Natal.
            </p>
          </div>
          <Bracket />
          <div className="audiences">
            {OST.audiences.map((a) => (
              <div key={a.who}>
                <h3>{a.who}</h3>
                <ul>
                  {a.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="actions">
            <Link to="/project/ost" className="btn btn-gold">
              Read the case study
            </Link>
            <ExternalLink href={OST.url} className="btn btn-on-band">
              Open the live site
            </ExternalLink>
          </div>
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="systems-heading">
        <div>
          <h2 id="systems-heading">Other systems</h2>
          <p className="muted">Internships, a product in progress and a national hackathon.</p>
        </div>
        <div>
          {SYSTEMS.map((p) => (
            <ProjectEntry key={p.id} project={p} />
          ))}
          <Link to="/project" className="text-link">
            All work, including earlier projects
          </Link>
        </div>
      </section>

      <section className="section sunk" aria-labelledby="sites-heading">
        <div className="wrap">
          <h2 id="sites-heading">Websites</h2>
          <SiteGrid />
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="record-heading">
        <div>
          <h2 id="record-heading">Track record</h2>
          <Link to="/about" className="text-link">
            Experience and skills
          </Link>
        </div>
        <Milestones />
      </section>

      <section className="wrap section closing" aria-labelledby="closing-heading">
        <h2 id="closing-heading">Hiring, or need something built?</h2>
        <p>
          Email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. For a website for your business or event, see{" "}
          <Link to="/studio">Lungas Web Lab</Link>.
        </p>
      </section>
    </>
  );
}
