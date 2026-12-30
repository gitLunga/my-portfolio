import React, { useState } from "react";
import { Link } from "react-router-dom";
import homeDesktop from "../Assets/ost/home-desktop.webp";
import { OST } from "../data/ost";
import { PLATFORMS } from "../data/platforms";
import { SYSTEMS, EARLIER, WEBSITES } from "../data/projects";
import { BrowserFrame } from "../components/Frames";
import ExternalLink from "../components/ExternalLink";
import PlatformShowcase from "../components/PlatformShowcase";
import ProjectEntry from "../components/ProjectEntry";
import Reveal from "../components/Reveal";
import SiteGrid from "../components/SiteGrid";
import Tags from "../components/Tags";

const FILTERS = [
  { id: "all", label: "All", count: 1 + PLATFORMS.length + WEBSITES.length + SYSTEMS.length + EARLIER.length },
  { id: "platforms", label: "Platforms", count: 1 + PLATFORMS.length },
  { id: "websites", label: "Websites", count: WEBSITES.length },
  { id: "more", label: "More projects", count: SYSTEMS.length + EARLIER.length },
];

export default function Work() {
  const [filter, setFilter] = useState("all");
  const shows = (group) => filter === "all" || filter === group;

  return (
    <>
      <header className="wrap page-head">
        <h1>Work</h1>
        <p className="lead">Platforms I've built at work and on my own, and websites that are live on the web.</p>
        <div className="filters" role="group" aria-label="Show projects">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
              <span className="filter-count">{f.count}</span>
            </button>
          ))}
        </div>
      </header>

      {shows("platforms") && (
        <>
          <section className="wrap feature" aria-labelledby="work-ost">
            <Link to="/project/ost" className="shot-link" aria-label="OST case study">
              <BrowserFrame host={OST.host}>
                <img src={homeDesktop} width="1440" height="883" alt="OST home page showing the 25th edition of the tournament" />
              </BrowserFrame>
            </Link>
            <div>
              <h2 id="work-ost">{OST.name}</h2>
              <p className="entry-meta">{OST.role}, 2026</p>
              <p>{OST.summary}</p>
              <Tags items={OST.stack} />
              <div className="actions">
                <Link to="/project/ost" className="btn btn-primary">
                  Read the case study
                </Link>
                <ExternalLink href={OST.url} className="btn btn-secondary">
                  Open the live site
                </ExternalLink>
              </div>
            </div>
          </section>

          <div className="wrap platform-list">
            {PLATFORMS.map((p) => (
              <PlatformShowcase key={p.id} platform={p} headingLevel="h2" />
            ))}
          </div>
        </>
      )}

      {shows("websites") && (
        <section className="section sunk" aria-labelledby="work-sites">
          <div className="wrap">
            <h2 id="work-sites" className="title">
              Websites
            </h2>
            <SiteGrid />
          </div>
        </section>
      )}

      {shows("more") && (
        <>
          <section className="wrap section split" aria-labelledby="work-systems">
            <div>
              <h2 id="work-systems">More systems</h2>
            </div>
            <div>
              {SYSTEMS.map((p) => (
                <Reveal key={p.id}>
                  <ProjectEntry project={p} />
                </Reveal>
              ))}
            </div>
          </section>

          <section className="wrap section split" aria-labelledby="work-earlier">
            <div>
              <h2 id="work-earlier">Earlier projects</h2>
            </div>
            <ul className="rows">
              {EARLIER.map((p) => (
                <li key={p.name}>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.summary}</p>
                  {p.source && <ExternalLink href={p.source}>Source code</ExternalLink>}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  );
}
