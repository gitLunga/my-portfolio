import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap page-head section">
      <h1>Page not found</h1>
      <p className="lead">That address doesn't match anything on this site.</p>
      <div className="actions">
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/project" className="btn btn-secondary">
          See my work
        </Link>
      </div>
    </div>
  );
}
