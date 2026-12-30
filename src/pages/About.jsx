import React from "react";
import { Link } from "react-router-dom";
import photo from "../Assets/lunga-ntshingila.webp";
import { PROFILE } from "../site/profile";
import { EXPERIENCE, SKILLS, EDUCATION } from "../data/record";
import Milestones from "../components/Milestones";
import Contributions from "../components/Contributions";
import GovTech from "../components/GovTech";

export default function About() {
  return (
    <>
      <header className="wrap hero hero-about">
        <div>
          <h1>About me</h1>
          <p className="lead">
            I'm {PROFILE.name}, a junior full-stack developer at {PROFILE.employer}, based in Pretoria.
          </p>
          <p>
            I like owning a system from the first commit to the day people start using it. At work that has meant a
            government procurement platform. On my own it has meant the{" "}
            <Link to="/project/ost">Osizweni Soccer Tournament system</Link>, which I built as the sole developer.
          </p>
          <p>
            I'm studying for an Advanced Diploma in Computer Science at Tshwane University of Technology alongside
            full-time work, and I coach student teams at hackathons.
          </p>
        </div>
        <figure className="portrait">
          <img src={photo} width="700" height="819" alt={PROFILE.name} />
        </figure>
      </header>

      <section className="wrap section split" aria-labelledby="experience">
        <div>
          <h2 id="experience">Experience</h2>
        </div>
        <div>
          {EXPERIENCE.map((job) => (
            <article key={job.org} className="entry">
              <div>
                <h3 className="entry-title">
                  {job.role}, {job.org}
                </h3>
                <p className="entry-meta">
                  {job.period}. {job.place}.
                </p>
                <ul className="bullets">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="skills">
        <div>
          <h2 id="skills">Skills</h2>
        </div>
        <dl className="spec">
          {SKILLS.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section split" aria-labelledby="activity">
        <div>
          <h2 id="activity">Code activity</h2>
        </div>
        <Contributions />
      </section>

      <GovTech />

      <section className="wrap section split" aria-labelledby="achievements">
        <div>
          <h2 id="achievements">Achievements</h2>
        </div>
        <Milestones />
      </section>

      <section className="wrap section split" aria-labelledby="education">
        <div>
          <h2 id="education">Education</h2>
        </div>
        <ul className="rows">
          {EDUCATION.map((e) => (
            <li key={e.title}>
              <h3>{e.title}</h3>
              <p className="muted">
                {e.org}, {e.period}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
