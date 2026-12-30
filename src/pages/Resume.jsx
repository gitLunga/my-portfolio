import React from "react";
import { Link } from "react-router-dom";
import { Download, Printer } from "lucide-react";
import { PROFILE } from "../site/profile";
import { OST } from "../data/ost";
import { SYSTEMS } from "../data/projects";
import { PLATFORMS, platformPath } from "../data/platforms";
import { EXPERIENCE, SKILLS, EDUCATION, MILESTONES } from "../data/record";

export default function Resume() {
  return (
    <div className="wrap resume">
      <header className="resume-head">
        <div>
          <h1>{PROFILE.name}</h1>
          <p className="lead">{PROFILE.role}</p>
          <p className="muted">
            {PROFILE.location}. <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.{" "}
            <a href={PROFILE.github}>github.com/gitLunga</a>
          </p>
        </div>
        <div className="actions no-print">
          <a href={`${import.meta.env.BASE_URL}${PROFILE.cvFile}`} className="btn btn-primary" download>
            <Download size={18} aria-hidden="true" />
            Download CV (PDF)
          </a>
          <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
            <Printer size={18} aria-hidden="true" />
            Print this page
          </button>
        </div>
      </header>

      <section aria-labelledby="r-profile">
        <h2 id="r-profile">Profile</h2>
        <p>
          Full-stack developer with production experience across two internships and as the sole developer of a live
          tournament system. Skilled in REST API design, multi-stage workflows, authentication, real-time features and
          web and mobile front ends. National hackathon winner, GovTech 2025 presenter and hackathon coach.
        </p>
      </section>

      <section aria-labelledby="r-experience">
        <h2 id="r-experience">Experience</h2>
        {EXPERIENCE.map((job) => (
          <article key={job.org}>
            <h3>
              {job.role}, {job.org}
            </h3>
            <p className="muted">
              {job.period}. {job.place}.
            </p>
            <ul className="bullets">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="r-projects">
        <h2 id="r-projects">Selected projects</h2>
        <article>
          <h3>
            <Link to="/project/ost">{OST.name}</Link>
          </h3>
          <p className="muted">{OST.role}, 2026</p>
          <p>
            {OST.summary} <a href={OST.url}>{OST.host}</a>
          </p>
          <p className="muted">{OST.stack.join(", ")}</p>
        </article>
        {PLATFORMS.map((p) => (
          <article key={p.id}>
            <h3>
              <Link to={platformPath(p.id)}>{p.name}</Link>
            </h3>
            <p className="muted">{p.role}</p>
            <p>
              {p.plain}{" "}
              {p.apps.filter((app) => app.url).map((app) => (
                <React.Fragment key={app.id}>
                  <a href={app.url}>{app.host}</a>{" "}
                </React.Fragment>
              ))}
            </p>
            <p className="muted">{p.stack.join(", ")}</p>
          </article>
        ))}
        {SYSTEMS.map((p) => (
          <article key={p.id}>
            <h3>{p.name}</h3>
            <p className="muted">{p.context}</p>
            <p>{p.summary}</p>
            {p.stack.length > 0 && <p className="muted">{p.stack.join(", ")}</p>}
          </article>
        ))}
      </section>

      <section aria-labelledby="r-skills">
        <h2 id="r-skills">Skills</h2>
        <dl className="spec">
          {SKILLS.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="r-education">
        <h2 id="r-education">Education</h2>
        <ul className="bullets">
          {EDUCATION.map((e) => (
            <li key={e.title}>
              {e.title}, {e.org} ({e.period})
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="r-achievements">
        <h2 id="r-achievements">Achievements</h2>
        <ul className="bullets">
          {MILESTONES.filter((m) => !m.to && !m.text.includes("Diploma")).map((m) => (
            <li key={m.text}>
              {m.text} ({m.year})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
