import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { platformPath } from "../data/platforms";
import Journey from "./Journey";
import Reveal from "./Reveal";
import SystemMap from "./SystemMap";
import Tags from "./Tags";

export default function PlatformShowcase({ platform, headingLevel: Heading = "h3" }) {
  const sub = Heading === "h2" ? "h3" : "h4";
  return (
    <Reveal as="article" className={`platform accent-${platform.accent}`}>
      <header className="platform-head">
        <p className="kicker">{platform.kicker}</p>
        <Heading className="platform-name">{platform.name}</Heading>
        <p className="platform-plain">{platform.plain}</p>
      </header>

      <SystemMap platform={platform} headingLevel={sub} />

      <Journey steps={platform.journey} label={`How a ${platform.name} application moves`} />

      <footer className="platform-foot">
        <div>
          <p className="entry-role">{platform.role}</p>
          <p className="muted">{platform.client}</p>
          <Tags items={platform.stack} />
        </div>
        <Link to={platformPath(platform.id)} className="btn btn-secondary">
          How {platform.name} works
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </footer>
    </Reveal>
  );
}
