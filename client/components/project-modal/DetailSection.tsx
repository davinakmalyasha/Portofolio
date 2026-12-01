import React from "react";

interface DetailSectionProps {
  index?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export default function DetailSection({
  index,
  title,
  description,
  children,
  className,
}: DetailSectionProps): React.JSX.Element {
  return (
    <section className={`pd-section ${className ?? ""}`.trim()}>
      <header className="pd-section-head">
        {index && <span className="pd-section-index">{index}</span>}
        <div className="pd-section-heading">
          <h3 className="pd-section-title">{title}</h3>
          {description && <p className="pd-section-desc">{description}</p>}
        </div>
      </header>
      <div className="pd-section-body">{children}</div>
    </section>
  );
}
