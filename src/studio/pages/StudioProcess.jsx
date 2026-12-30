import React from "react";
import { Link } from "react-router-dom";
import Steps from "../components/Steps";

export default function StudioProcess() {
  return (
    <>
      <header className="wrap st-page-head">
        <h1>How a project runs</h1>
        <p>Most personal and small business sites go from first message to launch in about a week.</p>
      </header>
      <div className="wrap st-last">
        <Steps />
        <p>
          <Link to="/studio/quote" className="st-btn st-btn-solid">
            Start with an estimate
          </Link>
        </p>
      </div>
    </>
  );
}
