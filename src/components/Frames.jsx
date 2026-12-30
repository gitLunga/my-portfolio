import React from "react";

/** A screenshot in a browser window that shows the real address. */
export function BrowserFrame({ host, children, className = "" }) {
  return (
    <div className={`frame-browser ${className}`}>
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-address">{host}</span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className = "" }) {
  return <div className={`frame-phone ${className}`}>{children}</div>;
}
