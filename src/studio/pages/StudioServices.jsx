import React from "react";
import { Link } from "react-router-dom";
import RateCard from "../components/RateCard";

const QUESTIONS = [
  ["How do payments work?", "A 50% deposit to start and the balance on delivery. Monthly maintenance is billed upfront each month."],
  ["Do you handle hosting and domains?", "I can set them up for you, or work with the hosting and domain you already have."],
  ["Who owns the code?", "You do. Once the final payment clears, the source and all rights are yours."],
  ["What if I need something that isn't listed?", "Custom builds are possible. Describe it and you'll get a straight answer on scope and price."],
];

export default function StudioServices() {
  return (
    <>
      <header className="wrap st-page-head">
        <h1>Services and prices</h1>
        <p>
          Each price is a range in rand. To see a total for your own job, <Link to="/studio/quote">build an estimate</Link>.
        </p>
      </header>

      <div className="wrap">
        <RateCard detailed headingLevel="h2" />
      </div>

      <section className="wrap section st-split" aria-labelledby="st-questions">
        <div>
          <h2 id="st-questions">Common questions</h2>
        </div>
        <dl className="st-faq">
          {QUESTIONS.map(([q, a]) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
