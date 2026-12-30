import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import MotionToggle from "./MotionToggle";
import { useMobileMenu } from "./MobileMenu";
import { PROFILE } from "../site/profile";

const LINKS = [
  { to: "/project", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/resume", label: "Résumé" },
  { to: "/contact", label: "Contact" },
  { to: "/studio", label: "Studio", className: "nav-studio" },
];

export default function Header() {
  const [open, setOpen] = useMobileMenu();

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link to="/" className="brand">
          {PROFILE.shortName}
        </Link>
        <div className="site-header-tools">
          <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => ["nav-link", l.className, isActive && "is-active"].filter(Boolean).join(" ")}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <MotionToggle />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
