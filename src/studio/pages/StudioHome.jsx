import React from "react";
import { Link } from "react-router-dom";
import homeDesktop from "../../Assets/ost/home-desktop.webp";
import homePhone from "../../Assets/ost/home-phone.webp";
import { BrowserFrame, PhoneFrame } from "../../components/Frames";
import { ALL_TIERS, formatZAR } from "../data/packages";
import BuildList from "../components/BuildList";
import RateCard from "../components/RateCard";
import Steps from "../components/Steps";

const from = (id) => formatZAR(ALL_TIERS.find((t) => t.id === id).priceMin);

const STARTING = [
  ["Portfolio site", from("portfolio")],
  ["Business website", from("small-business")],
  ["Online store", from("whatsapp-orders")],
  ["Site fixes, per day", from("fix-my-site")],
];

export default function StudioHome() {
  return (
    <>
      <section className="st-hero" aria-labelledby="st-title">
        <div className="wrap st-hero-grid">
          <div>
            <h1 id="st-title">Websites and web apps for South African businesses, clubs and events.</h1>
            <p>Designed and built in Pretoria. You deal directly with the person who writes the code.</p>
            <div className="actions">
              <Link to="/studio/quote" className="st-btn st-btn-solid">
                Get an estimate
              </Link>
              <Link to="/studio/work" className="st-btn st-btn-line">
                See recent builds
              </Link>
            </div>
          </div>
          <div className="st-devices">
            <BrowserFrame host="ost-lws.netlify.app">
              <img src={homeDesktop} width="1440" height="883" alt="A tournament website built by Lungas Web Lab, on a desktop screen" />
            </BrowserFrame>
            <PhoneFrame>
              <img src={homePhone} width="540" height="1169" alt="The same website on a phone" />
            </PhoneFrame>
          </div>
        </div>
      </section>

      <section className="st-strip" aria-label="Starting prices">
        <dl className="wrap">
          {STARTING.map(([label, price]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>from {price}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section" aria-labelledby="st-builds">
        <h2 id="st-builds">Recent builds</h2>
        <BuildList />
      </section>

      <section className="st-sunk section" aria-labelledby="st-prices">
        <div className="wrap st-split">
          <div>
            <h2 id="st-prices">What it costs</h2>
            <p>
              Prices are ranges because the final figure depends on pages, content and changes. Half to start, the rest
              on delivery.
            </p>
            <Link to="/studio/services" className="text-link">
              What each package includes
            </Link>
          </div>
          <RateCard />
        </div>
      </section>

      <section className="wrap section" aria-labelledby="st-process">
        <h2 id="st-process">A small site is usually live in about a week</h2>
        <Steps />
      </section>
    </>
  );
}
