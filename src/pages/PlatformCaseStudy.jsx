import React from "react";
import { Link } from "react-router-dom";
import { PLATFORMS, platformPath } from "../data/platforms";
import ExternalLink from "../components/ExternalLink";
import Reveal from "../components/Reveal";
import SystemMap from "../components/SystemMap";
import Tags from "../components/Tags";

export default function PlatformCaseStudy({ id }) {
  const platform = PLATFORMS.find((p) => p.id === id);
  const other = PLATFORMS.find((p) => p.id !== id);

  return (
    <article className={`accent-${platform.accent}`}>
      <header className="wrap page-head">
        <p className="crumb">
          <Link to="/project">Work</Link>
        </p>
        <p className="kicker">{platform.kicker}</p>
        <h1>{platform.name}</h1>
        <p className="lead">{platform.plain}</p>
        <div className="actions">
          {platform.apps.filter((app) => app.url).map((app, i) => (
            <ExternalLink key={app.id} href={app.url} className={i ? "btn btn-secondary" : "btn btn-primary"}>
              Open the {app.name.toLowerCase()}
            </ExternalLink>
          ))}
        </div>
      </header>

      <div className="wrap">
        <dl className="factsheet">
          <div>
            <dt>My part</dt>
            <dd>{platform.role}</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>{platform.client}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>
              <Tags items={platform.stack} />
            </dd>
          </div>
        </dl>
      </div>

      <section className="wrap section" aria-labelledby="fits">
        <h2 id="fits" className="title">
          How it fits together
        </h2>
        <SystemMap platform={platform} headingLevel="h3" />
        {platform.mobile && <p className="system-note">{platform.mobile}</p>}
      </section>

      <section className="section sunk" aria-labelledby="moves">
        <div className="wrap">
          <h2 id="moves" className="title">
            How an application moves
          </h2>
          <ol className="stages" style={{ "--steps": platform.journey.length }}>
            {platform.journey.map(([name, what], i) => (
              <Reveal as="li" key={name} delay={i * 80}>
                <span className="journey-dot" style={{ "--step": i }} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{name}</h3>
                <p>{what}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="matters">
        <div>
          <h2 id="matters">What matters in it</h2>
        </div>
        <ul className="rows">
          {platform.highlights.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section closing" aria-labelledby="next">
        <h2 id="next">Next: {other.name}</h2>
        <p>
          <Link to={platformPath(other.id)}>How {other.name} works</Link>, or{" "}
          <Link to="/project/ost">the tournament system I built on my own</Link>.
        </p>
      </section>
    </article>
  );
}
