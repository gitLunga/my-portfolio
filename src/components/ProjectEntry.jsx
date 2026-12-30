import React from "react";
import Tags from "./Tags";
import ApprovalFlow from "./ApprovalFlow";

/** One system in a record list: facts on the left, its visual on the right. */
export default function ProjectEntry({ project, headingLevel: Heading = "h3" }) {
  const visual = project.image ? (
    <img
      className="entry-shot"
      src={project.image.src}
      width={project.image.width}
      height={project.image.height}
      alt={project.image.alt}
      loading="lazy"
      decoding="async"
    />
  ) : project.flow ? (
    <ApprovalFlow steps={project.flow} />
  ) : null;

  return (
    <article className={visual ? "entry has-visual" : "entry"}>
      <div>
        <Heading className="entry-title">{project.name}</Heading>
        <p className="entry-meta">{project.context}</p>
        <p>{project.summary}</p>
        <p className="entry-role">{project.role}</p>
        <Tags items={project.stack} />
      </div>
      {visual}
    </article>
  );
}
