import React from "react";
import { Link } from "react-router-dom";
import homeDesktop from "../../Assets/ost/home-desktop.webp";
import { OST } from "../../data/ost";
import { BrowserFrame } from "../../components/Frames";
import ExternalLink from "../../components/ExternalLink";
import { STUDIO_WORK } from "../data/work";

export default function BuildList({ headingLevel: Heading = "h3" }) {
  return (
    <>
      <article className="build-lead">
        <BrowserFrame host={OST.host}>
          <img src={homeDesktop} width="1440" height="883" alt="Osizweni Soccer Tournament website" loading="lazy" />
        </BrowserFrame>
        <div>
          <Heading>{OST.name}</Heading>
          <p>
            A 32-team tournament run from one web app: live scores for supporters, squads and team sheets for managers,
            and match control for the organisers.
          </p>
          <p className="site-links">
            <ExternalLink href={OST.url}>Visit site</ExternalLink>
            <Link to="/project/ost" className="text-link">
              How it was built
            </Link>
          </p>
        </div>
      </article>

      <ul className="build-grid">
        {STUDIO_WORK.map((site) => (
          <li key={site.id}>
            <a href={site.url} target="_blank" rel="noopener noreferrer" className="shot-link" aria-label={`Visit ${site.name}`}>
              <BrowserFrame host={site.host}>
                <img
                  src={site.image.src}
                  width={site.image.width}
                  height={site.image.height}
                  style={{ objectPosition: site.image.position }}
                  alt={`${site.name} website`}
                  loading="lazy"
                />
              </BrowserFrame>
            </a>
            <Heading>{site.name}</Heading>
            <p className="st-muted">{site.kind}</p>
            <p>{site.benefit}</p>
            <ExternalLink href={site.url}>Visit site</ExternalLink>
          </li>
        ))}
      </ul>
    </>
  );
}
