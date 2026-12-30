import React from "react";
import full from "../Assets/ost/bracket-2400.webp";
import medium from "../Assets/ost/bracket-1200.webp";
import final from "../Assets/ost/bracket-final.webp";

/**
 * The knockout draw exported by the OST app itself. The whole draw is
 * unreadable on a phone, so small screens get the semi-finals and final.
 */
export default function Bracket({ eager = false }) {
  return (
    <figure className="bracket">
      <a href={full} target="_blank" rel="noopener noreferrer" aria-label="Open the full knockout draw in a new tab">
        <picture>
          <source media="(max-width: 700px)" srcSet={final} width="900" height="578" />
          <img
            src={medium}
            srcSet={`${medium} 1200w, ${full} 2400w`}
            sizes="(min-width: 1240px) 1200px, 100vw"
            width="2400"
            height="1043"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            alt="OST knockout draw for 32 teams, from the round of 32 to the final between 16 United FC and Mjali All Stars FC"
          />
        </picture>
      </a>
      <figcaption>The knockout draw, exported as a picture by the app itself. Select it to see all 32 teams.</figcaption>
    </figure>
  );
}
