import React from "react";
import { Link } from "react-router-dom";
import homeDesktop from "../Assets/ost/home-desktop.webp";
import homePhone from "../Assets/ost/home-phone.webp";
import fixturesPhone from "../Assets/ost/fixtures-phone.webp";
import { OST } from "../data/ost";
import { PROFILE } from "../site/profile";
import { BrowserFrame, PhoneFrame } from "../components/Frames";
import Bracket from "../components/Bracket";
import ExternalLink from "../components/ExternalLink";
import Tags from "../components/Tags";

export default function OstCaseStudy() {
  return (
    <article>
      <header className="wrap page-head">
        <p className="crumb">
          <Link to="/project">Work</Link>
        </p>
        <h1>
          {OST.name}: website and <span className="nowrap">match-day</span> system
        </h1>
        <p className="lead">
          {PROFILE.name} designed and built it as the sole developer, from the database to the deployment.
        </p>
        <div className="actions">
          <ExternalLink href={OST.url} className="btn btn-primary">
            Open the live site
          </ExternalLink>
          <Link to="/contact" className="btn btn-secondary">
            Ask me about it
          </Link>
        </div>
      </header>

      <div className="wrap">
        <dl className="factsheet">
          {OST.facts.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
          <div>
            <dt>Built with</dt>
            <dd>
              <Tags items={OST.stack} />
            </dd>
          </div>
        </dl>
      </div>

      <div className="band band-screens">
        <div className="wrap screens">
          <BrowserFrame host={OST.host} className="screens-desktop">
            <img src={homeDesktop} width="1440" height="883" alt="OST home page on a desktop screen" />
          </BrowserFrame>
          <PhoneFrame className="screens-phone">
            <img src={homePhone} width="540" height="1169" alt="OST home page on a phone" loading="lazy" />
          </PhoneFrame>
          <PhoneFrame className="screens-phone">
            <img src={fixturesPhone} width="540" height="1169" alt="OST fixtures on a phone, with the final and semi-final results" loading="lazy" />
          </PhoneFrame>
        </div>
      </div>

      <section className="wrap section split" aria-labelledby="job">
        <div>
          <h2 id="job">The job</h2>
        </div>
        <div className="prose">
          <p>
            The Osizweni Soccer Tournament has been played since 2001 and draws 32 teams to Osizweni Stadium every
            December. Three groups of people need different things from it at the same moment.
          </p>
          <p>
            Supporters want scores on their phones without signing up. Team managers need to register a squad that
            meets the rules and hand in a team sheet before kick-off. Organisers have to run each match as it happens
            and keep a record they can stand behind.
          </p>
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="built">
        <div>
          <h2 id="built">What I built</h2>
        </div>
        <div className="audiences audiences-page">
          {OST.audiences.map((a) => (
            <div key={a.who}>
              <h3>{a.who}</h3>
              <p className="muted">{a.note}</p>
              <ul>
                {a.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="draw">
        <div className="wrap">
          <div className="band-head">
            <h2 id="draw">One draw, from phone to print</h2>
            <p>Organisers share the whole bracket as a single high-resolution image, built by the app from live results.</p>
          </div>
          <Bracket />
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="decisions">
        <div>
          <h2 id="decisions">Decisions that mattered</h2>
        </div>
        <ul className="rows">
          {OST.decisions.map((d) => (
            <li key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section split" aria-labelledby="testing">
        <div>
          <h2 id="testing">How it is tested</h2>
        </div>
        <div className="prose">
          <p>{OST.testing}</p>
        </div>
      </section>

      <section className="wrap section closing" aria-labelledby="next">
        <h2 id="next">Running a tournament or an event?</h2>
        <p>
          I take on this kind of work through <Link to="/studio">Lungas Web Lab</Link>, or{" "}
          <Link to="/contact">get in touch</Link> about a role.
        </p>
      </section>
    </article>
  );
}
