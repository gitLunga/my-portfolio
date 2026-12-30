import React from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, Phone, Mail, CodeXml, Store } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import ErrorBoundary from "../components/ErrorBoundary";
import { useMobileMenu } from "../components/MobileMenu";
import { STUDIO_CONTACT, buildWhatsAppLink } from "./data/packages";

const LINKS = [
  { to: "/studio/work", label: "Recent builds" },
  { to: "/studio/services", label: "Prices" },
  { to: "/studio/process", label: "How it works" },
  { to: "/studio/quote", label: "Get an estimate" },
];

export const whatsAppHref = buildWhatsAppLink("Hi Lunga, I'd like to ask about a website.");

export default function StudioLayout() {
  const [open, setOpen] = useMobileMenu();
  const { pathname } = useLocation();

  return (
    <div className="studio">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="st-header">
        <div className="st-switch-bar">
          <nav className="wrap" aria-label="Switch site">
            <div className="st-switch">
              <Link to="/">
                <CodeXml size={18} aria-hidden="true" />
                Developer portfolio
              </Link>
              <span aria-current="true">
                <Store size={18} aria-hidden="true" />
                Studio
              </span>
            </div>
          </nav>
        </div>
        <div className="wrap st-header-row">
          <Link to="/studio" className="st-logo">
            Lungas <span>Web Lab</span>
          </Link>
          <div className="st-header-tools">
            <nav id="studio-nav" className={open ? "st-nav is-open" : "st-nav"} aria-label="Studio">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle />
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className="st-btn st-btn-solid st-wa" aria-label="Message us on WhatsApp">
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="studio-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      <footer className="st-footer">
        <div className="wrap st-footer-row">
          <div>
            <p className="st-footer-title">Tell me what you need.</p>
            <p>A message is enough to start. You'll get a reply the same day.</p>
          </div>
          <ul className="st-contact">
            <li>
              <a href={whatsAppHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={20} aria-hidden="true" />
                WhatsApp {STUDIO_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:+${STUDIO_CONTACT.phoneE164}`}>
                <Phone size={20} aria-hidden="true" />
                Call {STUDIO_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${STUDIO_CONTACT.email}`}>
                <Mail size={20} aria-hidden="true" />
                {STUDIO_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="wrap st-footer-base">
          <p>Lungas Web Lab, Pretoria. Run by {STUDIO_CONTACT.ownerName}.</p>
          <Link to="/">Lunga's developer portfolio</Link>
        </div>
      </footer>
    </div>
  );
}
