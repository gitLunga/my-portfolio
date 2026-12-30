import React from "react";
import photo from "../Assets/events/govtech-2025.webp";
import ExternalLink from "./ExternalLink";

const POST =
  "https://www.linkedin.com/posts/lunga-ntshingila-9854742a9_govtech2025-digitaltransformation-durbanicc-activity-7371219698287476736-3Ik7";

export default function GovTech() {
  return (
    <section className="wrap section event" aria-labelledby="govtech-heading">
      <figure className="event-photo">
        <img
          src={photo}
          width="720"
          height="960"
          alt="Lunga at the Malcam exhibition stall at GovTech 2025, beside a screen introducing Broadcastly"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div>
        <p className="kicker">Speaker and presenter, Durban, September 2025</p>
        <h2 id="govtech-heading">GovTech 2025</h2>
        <p>
          I pitched Broadcastly on stage at SITA's national conference, on the theme "One Data. One Citizen. One Journey",
          then spent a day at our exhibition stall at the Durban ICC talking with delegates and public sector leaders.
        </p>
        <p>
          Broadcastly is a WhatsApp-powered municipal communication platform, developed in collaboration with Malcam
          Solution. The pitch showed how mobile-first messaging streamlines public service delivery and citizen
          engagement.
        </p>
        <p>
          <ExternalLink href={POST}>Read my post about the day</ExternalLink>
        </p>
      </div>
    </section>
  );
}
