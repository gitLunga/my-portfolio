import React from "react";
import { Database } from "lucide-react";
import { BrowserFrame } from "./Frames";
import ExternalLink from "./ExternalLink";

function AppDoor({ app, platform, headingLevel: Heading }) {
  const frame = (
    <BrowserFrame host={app.host || "Staff sign-in"}>
      <img
        src={app.image.src}
        width={app.image.width}
        height={app.image.height}
        alt={app.image.alt}
        loading="lazy"
        decoding="async"
      />
    </BrowserFrame>
  );

  return (
    <div className="door">
      {app.url ? (
        <a href={app.url} target="_blank" rel="noopener noreferrer" className="shot-link" aria-label={`Open the ${platform} ${app.name.toLowerCase()}`}>
          {frame}
        </a>
      ) : (
        frame
      )}
      <p className="door-audience">{app.audience}</p>
      <Heading className="door-name">{app.name}</Heading>
      <p className="door-does">{app.does}</p>
      {app.url && <ExternalLink href={app.url}>Open {app.name.toLowerCase()}</ExternalLink>}
    </div>
  );
}

/** How a platform fits together: two front doors sharing one back end. */
export default function SystemMap({ platform, headingLevel = "h4" }) {
  const [first, second] = platform.apps;
  return (
    <div className="system">
      <AppDoor app={first} platform={platform.name} headingLevel={headingLevel} />
      <div className="wire" aria-hidden="true" />
      <div className="core">
        <Database size={26} aria-hidden="true" />
        <p className="core-name">{platform.core.name}</p>
        <p className="core-tech">{platform.core.tech}</p>
      </div>
      <div className="wire is-back" aria-hidden="true" />
      <AppDoor app={second} platform={platform.name} headingLevel={headingLevel} />
    </div>
  );
}
