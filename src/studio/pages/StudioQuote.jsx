import React, { useState } from "react";
import { PACKAGE_CATEGORIES, ALL_TIERS, formatZAR, priceRange, STUDIO_CONTACT, buildWhatsAppLink } from "../data/packages";

// Add-ons sit on top of a package. Each keeps its own range so the total
// stays an honest estimate.
const ADD_ONS = [
  { id: "extra-pages", label: "3 extra pages", priceMin: 300, priceMax: 600 },
  { id: "seo", label: "Basic SEO setup", priceMin: 200, priceMax: 400 },
  { id: "logo", label: "Simple logo design", priceMin: 250, priceMax: 500 },
  { id: "maintenance", label: "First month of maintenance", priceMin: 150, priceMax: 600 },
];

const range = (item) => `${formatZAR(item.priceMin)} – ${formatZAR(item.priceMax)}`;

export default function StudioQuote() {
  const [tierId, setTierId] = useState(ALL_TIERS[0].id);
  const [picked, setPicked] = useState([]);
  const [about, setAbout] = useState({ name: "", detail: "" });

  const tier = ALL_TIERS.find((t) => t.id === tierId);
  // Monthly maintenance as the package already includes its first month.
  const offered = ADD_ONS.filter((a) => !(tierId === "maintenance" && a.id === "maintenance"));
  const extras = offered.filter((a) => picked.includes(a.id));

  const total = {
    priceMin: extras.reduce((sum, a) => sum + a.priceMin, tier.priceMin),
    priceMax: extras.reduce((sum, a) => sum + a.priceMax, tier.priceMax),
  };

  const message = [
    "Hi Lunga, I'd like a quote for a website.",
    "",
    `Package: ${tier.name} (${tier.category})`,
    extras.length ? `Add-ons: ${extras.map((a) => a.label).join(", ")}` : null,
    `Estimated range: ${range(total)}`,
    about.name ? `\nMy name: ${about.name}` : null,
    about.detail ? `Details: ${about.detail}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <>
      <header className="wrap st-page-head">
        <h1>Get an estimate</h1>
        <p>Choose a package and any extras. Your estimate updates as you go, ready to send.</p>
      </header>

      <div className="wrap quote">
        <form onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>What do you need?</legend>
            {PACKAGE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="quote-group">
                <p className="st-muted">{cat.label}</p>
                {cat.tiers.map((t) => (
                  <label key={t.id} className="choice">
                    <input type="radio" name="tier" value={t.id} checked={t.id === tierId} onChange={() => setTierId(t.id)} />
                    <span className="choice-name">{t.name}</span>
                    <span className="choice-price">{priceRange(t)}</span>
                  </label>
                ))}
              </div>
            ))}
          </fieldset>

          <fieldset>
            <legend>Anything extra?</legend>
            <div className="quote-group">
              {offered.map((a) => (
                <label key={a.id} className="choice">
                  <input type="checkbox" checked={picked.includes(a.id)} onChange={() => toggle(a.id)} />
                  <span className="choice-name">{a.label}</span>
                  <span className="choice-price">{range(a)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>About you (optional)</legend>
            <div className="quote-about">
              <label>
                Your name
                <input type="text" autoComplete="name" value={about.name} onChange={(e) => setAbout({ ...about, name: e.target.value })} />
              </label>
              <label>
                What's the project?
                <input type="text" value={about.detail} onChange={(e) => setAbout({ ...about, detail: e.target.value })} />
              </label>
            </div>
          </fieldset>
        </form>

        <aside className="slip" id="estimate" aria-labelledby="slip-title">
          <p className="slip-from">Lungas Web Lab</p>
          <h2 id="slip-title">Your estimate</h2>
          <ul>
            <li>
              <span>{tier.name}</span>
              <span>{priceRange(tier)}</span>
            </li>
            {extras.map((a) => (
              <li key={a.id}>
                <span>{a.label}</span>
                <span>{range(a)}</span>
              </li>
            ))}
          </ul>
          <p className="slip-total" aria-live="polite">
            <span>Total</span>
            <strong data-testid="quote-total">{range(total)}</strong>
          </p>
          <p className="slip-note">A starting point, not an invoice. 50% deposit to start, the balance on delivery.</p>
          <a href={buildWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="st-btn st-btn-solid">
            Send on WhatsApp
          </a>
          <a
            href={`mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent("Website quote request")}&body=${encodeURIComponent(message)}`}
            className="text-link"
          >
            Send by email instead
          </a>
        </aside>

        <a href="#estimate" className="quote-bar">
          <span>
            {formatZAR(total.priceMin)} to {formatZAR(total.priceMax)}
          </span>
          <span>Review and send</span>
        </a>
      </div>
    </>
  );
}
