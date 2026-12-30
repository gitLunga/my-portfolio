import React from "react";
import { BrowserFrame } from "./Frames";
import ExternalLink from "./ExternalLink";
import Reveal from "./Reveal";
import { WEBSITES } from "../data/projects";

export default function SiteGrid({ headingLevel: Heading = "h3" }) {
  return (
    <ul className="site-grid">
      {WEBSITES.map((site, i) => (
        <Reveal as="li" key={site.id} delay={(i % 2) * 90}>
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="shot-link" aria-label={`Visit ${site.name}`}>
            <BrowserFrame host={site.host}>
              <img
                src={site.image.src}
                width={site.image.width}
                height={site.image.height}
                style={{ objectPosition: site.image.position }}
                alt={`${site.name} website`}
                loading="lazy"
                decoding="async"
              />
            </BrowserFrame>
          </a>
          <Heading className="site-name">{site.name}</Heading>
          <p className="muted">{site.kind}</p>
          <p className="site-links">
            <ExternalLink href={site.url}>Visit site</ExternalLink>
            {site.source && <ExternalLink href={site.source}>Source code</ExternalLink>}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
