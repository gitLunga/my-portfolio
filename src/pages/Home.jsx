import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../site/profile";
import { OST } from "../data/ost";
import { PLATFORMS } from "../data/platforms";
import { SYSTEMS, WEBSITES } from "../data/projects";
import homeDesktop from "../Assets/ost/home-desktop.webp";
import ExternalLink from "../components/ExternalLink";
import GovTech from "../components/GovTech";
import { BrowserFrame } from "../components/Frames";
import Hero from "../components/Hero";
import Milestones from "../components/Milestones";
import PlatformShowcase from "../components/PlatformShowcase";
import ProjectEntry from "../components/ProjectEntry";
import Reveal from "../components/Reveal";
import SiteGrid from "../components/SiteGrid";
import Stats from "../components/Stats";
import TechMarquee from "../components/TechMarquee";

const LIVE_COUNT = 1 + PLATFORMS.reduce((sum, p) => sum + p.apps.filter((app) => app.url).length, 0) + WEBSITES.length;

const STATS = [
  { value: LIVE_COUNT, label: "live apps and websites linked here" },
  { value: PLATFORMS.length, label: "platforms for government and municipal use" },
  { value: 32, label: "teams in the tournament my OST system runs" },
  { value: 30, suffix: "%", label: "faster issue resolution on a support desk I built" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Stats items={STATS} />
      <TechMarquee />

      <section className="band" aria-labelledby="ost-heading">
        <div className="wrap ost-feature">
          <div>
            <h2 id="ost-heading">{OST.name}</h2>
            <p>
              I was the sole developer of the tournament's website and match-day system, built for its 25th edition: 32 teams,
              24 to 30 December 2026, in Newcastle, KwaZulu-Natal.
            </p>
            <p>Supporters follow live scores, team managers register squads and organisers run each match from it.</p>
            <div className="actions">
              <Link to="/project/ost" className="btn btn-gold">
                Read the case study
              </Link>
              <ExternalLink href={OST.url} className="btn btn-on-band">
                Open the live site
              </ExternalLink>
            </div>
          </div>
          <Reveal className="ost-shot">
            <a href={OST.url} target="_blank" rel="noopener noreferrer" className="shot-link" aria-label="Visit the OST website">
              <BrowserFrame host={OST.host}>
                <img src={homeDesktop} width="1440" height="883" alt="OST home page" loading="lazy" decoding="async" />
              </BrowserFrame>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="platforms-heading">
        <div className="section-head">
          <h2 id="platforms-heading" className="title">
            Platforms I built at work
          </h2>
          <p className="muted">Each one is two web apps sharing one back end.</p>
        </div>
        {PLATFORMS.map((p) => (
          <PlatformShowcase key={p.id} platform={p} />
        ))}
      </section>

      <section className="section sunk" aria-labelledby="sites-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="sites-heading" className="title">
              Websites
            </h2>
            <p className="muted">Stores, artist pages and a design studio, all online.</p>
          </div>
          <SiteGrid />
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="systems-heading">
        <div>
          <h2 id="systems-heading">More systems</h2>
          <p className="muted">Municipal messaging, an internship, a product in progress and a national hackathon.</p>
        </div>
        <div>
          {SYSTEMS.map((p) => (
            <Reveal key={p.id}>
              <ProjectEntry project={p} />
            </Reveal>
          ))}
          <Link to="/project" className="text-link">
            All work, including earlier projects
          </Link>
        </div>
      </section>

      <GovTech />

      <section className="wrap section split" aria-labelledby="record-heading">
        <div>
          <h2 id="record-heading">Track record</h2>
          <Link to="/about" className="text-link">
            Experience and skills
          </Link>
        </div>
        <Reveal>
          <Milestones />
        </Reveal>
      </section>

      <section className="wrap closing-wrap" aria-labelledby="closing-heading">
        <Reveal className="closing-panel">
          <h2 id="closing-heading">Hiring, or need something built?</h2>
          <p>
            Email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. For a website for your business or event, see{" "}
            <Link to="/studio">Lungas Web Lab</Link>.
          </p>
          <div className="actions">
            <Link to="/contact" className="btn btn-glow">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
