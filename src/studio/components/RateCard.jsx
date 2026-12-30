import React from "react";
import { PACKAGE_CATEGORIES, priceRange } from "../data/packages";

/** Every package and price in one table, the way a printed rate card reads. */
export default function RateCard({ detailed = false, headingLevel: Heading = "h3" }) {
  return (
    <div className="rate-card">
      {PACKAGE_CATEGORIES.map((cat) => (
        <section key={cat.id} aria-labelledby={`rate-${cat.id}`}>
          <Heading id={`rate-${cat.id}`}>{cat.label}</Heading>
          <ul>
            {cat.tiers.map((tier) => (
              <li key={tier.id}>
                <div>
                  <p className="rate-name">{tier.name}</p>
                  <p className="rate-scope">{tier.pages}</p>
                </div>
                {detailed && (
                  <ul className="rate-includes" aria-label={`${tier.name} includes`}>
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <p className="rate-price">{priceRange(tier)}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
