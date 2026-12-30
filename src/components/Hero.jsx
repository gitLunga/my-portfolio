import React from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import photo from "../Assets/lunga-ntshingila.webp";
import { PROFILE } from "../site/profile";
import Constellation from "./Constellation";
import SocialLinks from "./SocialLinks";
import Typewriter from "./Typewriter";

const PHRASES = ["government platforms", "match-day systems", "mobile apps", "websites people use"];

const LIVE = [
  { to: "/project/ost", name: "OST", note: "Tournament system" },
  { to: "/project/dojcd-connect", name: "DOJCD Connect", note: "Government procurement" },
  { to: "/project/indigent-register", name: "Indigent Register", note: "Municipal services" },
];

export default function Hero() {
  return (
    <section className="hero-stage" aria-labelledby="hero-name">
      <Constellation />
      <div className="wrap hero-grid">
        <div>
          <p className="hero-badge">
            <span className="pulse" aria-hidden="true" />
            Available for work
          </p>
          <h1 id="hero-name">
            Lunga Nhlakanipho <span className="grad">Ntshingila</span>
          </h1>
          <Typewriter lead="I build" phrases={PHRASES} summary="I build government platforms, match-day systems, mobile apps and websites." />
          <p className="hero-lead">
            Full-stack developer in Pretoria, taking web and mobile systems from the database to the screen people use.
          </p>
          <div className="actions">
            <Link to="/project/ost" className="btn btn-glow">
              Read the OST case study
            </Link>
            <Link to="/project" className="btn btn-on-band">
              See all work
            </Link>
            <a href={`${import.meta.env.BASE_URL}${PROFILE.cvFile}`} className="btn btn-on-band" download>
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <SocialLinks labels />
        </div>

        <div className="hero-visual">
          <div className="orbit">
            <img src={photo} width="700" height="819" alt={PROFILE.name} fetchpriority="high" />
          </div>
          <ul className="live-chips" aria-label="Platforms that are live">
            {LIVE.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <span className="pulse" aria-hidden="true" />
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.note}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
