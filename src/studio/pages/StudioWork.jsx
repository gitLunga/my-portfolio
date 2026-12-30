import React from "react";
import { Link } from "react-router-dom";
import BuildList from "../components/BuildList";

export default function StudioWork() {
  return (
    <>
      <header className="wrap st-page-head">
        <h1>Recent builds</h1>
        <p>Every one of these is online. Open them on your phone and try them.</p>
      </header>
      <div className="wrap st-last">
        <BuildList headingLevel="h2" />
        <p>
          <Link to="/studio/quote" className="st-btn st-btn-solid">
            Get an estimate
          </Link>
        </p>
      </div>
    </>
  );
}
