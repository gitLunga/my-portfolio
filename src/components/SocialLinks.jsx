import React from "react";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { PROFILE } from "../site/profile";

export default function SocialLinks({ instagram = false, labels = false }) {
  const links = [
    { href: PROFILE.github, label: "GitHub", Icon: Github },
    { href: PROFILE.linkedin, label: "LinkedIn", Icon: Linkedin },
    instagram && { href: PROFILE.instagram, label: "Instagram", Icon: Instagram },
    { href: `mailto:${PROFILE.email}`, label: "Email", Icon: Mail },
  ].filter(Boolean);

  return (
    <ul className={labels ? "social social-labelled" : "social"}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={labels ? undefined : label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener noreferrer" } : {})}
          >
            <Icon size={20} aria-hidden="true" />
            {labels && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
