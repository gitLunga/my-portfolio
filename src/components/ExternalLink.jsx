import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ExternalLink({ href, children, className = "text-link" }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
