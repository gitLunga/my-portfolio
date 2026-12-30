import React from "react";

export default function ApprovalFlow({ steps }) {
  return (
    <ol className="flow" aria-label="Approval stages">
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}
