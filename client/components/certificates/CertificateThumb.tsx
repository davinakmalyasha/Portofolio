"use client";

import React, { useState } from "react";
import ProgressiveImage from "../ProgressiveImage";

interface CertificateThumbProps {
  src?: string;
  title: string;
  className?: string;
}

export default function CertificateThumb({
  src,
  title,
  className = "certificate-thumb"
}: CertificateThumbProps): React.JSX.Element {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const mark = title
      .replace(/[^A-Za-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter(Boolean)[0]
      ?.slice(0, 4)
      .toUpperCase();

    return (
      <div className={`${className} ${className}--empty`} aria-hidden="true">
        <span className="certificate-thumb-mark">{mark ?? "DOC"}</span>
        <span className="certificate-thumb-caption">ON FILE</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <ProgressiveImage
        src={src}
        alt={`${title} certificate preview`}
        fill
        sizes="150px"
        quality={82}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
