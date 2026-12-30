import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import { PROFILE } from "../site/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-row">
        <div>
          <p className="footer-name">{PROFILE.name}</p>
          <p className="muted">
            {PROFILE.role} in {PROFILE.location}
          </p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <Link to="/project">Work</Link>
          <Link to="/project/ost">OST case study</Link>
          <Link to="/about">About</Link>
          <Link to="/resume">Résumé</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/studio">Lungas Web Lab</Link>
        </nav>
        <SocialLinks instagram />
      </div>
      <div className="wrap">
        {/* The year is baked in at build time and may differ for the visitor. */}
        <p className="copyright" suppressHydrationWarning>
          {`© ${new Date().getFullYear()} ${PROFILE.name}`}
        </p>
      </div>
    </footer>
  );
}
