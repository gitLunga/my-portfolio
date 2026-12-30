import React from "react";
import { Link } from "react-router-dom";
import homeDesktop from "../Assets/ost/home-desktop.webp";
import { OST } from "../data/ost";
import { SYSTEMS, EARLIER } from "../data/projects";
import { BrowserFrame } from "../components/Frames";
import ExternalLink from "../components/ExternalLink";
import ProjectEntry from "../components/ProjectEntry";
import SiteGrid from "../components/SiteGrid";
import Tags from "../components/Tags";

export default function Work() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Work</h1>
        <p className="lead">Systems I've built at work and on my own, and websites that are live on the web.</p>
      </header>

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

      <section className="wrap section split" aria-labelledby="work-systems">
        <div>
          <h2 id="work-systems">Systems</h2>
        </div>
        <div>
          {SYSTEMS.map((p) => (
            <ProjectEntry key={p.id} project={p} />
          ))}
        </div>
      </section>

      <section className="section sunk" aria-labelledby="work-sites">
        <div className="wrap">
          <h2 id="work-sites">Websites</h2>
          <SiteGrid />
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
  );
}
