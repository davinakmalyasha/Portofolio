"use client";

import React, { useEffect, useRef, useState } from "react";
import ProgressiveImage from "../ProgressiveImage";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Certificate } from "../../types/portfolio.types";

// Intrinsic dimensions of the certificate scans (measured from source).
// Lets next/image emit a correctly-proportioned AVIF/WebP without any
// layout shift; CSS (.cert-sheet-figure img) keeps the 58vh cap.
const CERT_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/imgOrIcon/certificates/ibm-ai-engineering.png": { width: 2200, height: 1700 },
  "/imgOrIcon/certificates/ibm-rag-agentic-ai.png": { width: 2200, height: 1700 },
  "/imgOrIcon/certificates/vanderbilt-ai-agent-developer.png": { width: 2200, height: 1700 },
  "/imgOrIcon/certificates/eprt-telkom.png": { width: 1700, height: 2200 },
};

interface CertificateLightboxProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateLightbox({
  certificate,
  onClose,
}: CertificateLightboxProps): React.JSX.Element {
  const [failedId, setFailedId] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const showImage = Boolean(certificate?.image) && failedId !== certificate?.id;

  useEffect(() => {
    if (!certificate) return;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [certificate, onClose]);

  useEffect(() => {
    if (certificate) {
      if (!previousFocusRef.current && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      panelRef.current?.focus();
      return;
    }

    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [certificate]);

  const sheet = (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="cert-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            className="cert-lightbox-panel cert-sheet"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.title} credential`}
            tabIndex={-1}
          >
            <header className="cert-sheet-head">
              <div className="cert-sheet-heading">
                <span className="pm-kicker">Verified credential</span>
                <h2>{certificate.title}</h2>
                <p className="cert-sheet-meta">
                  {certificate.issuer} · {certificate.year}
                </p>
              </div>

              <button
                type="button"
                className="cert-sheet-close cursor-target"
                data-cursor="CLOSE"
                onClick={onClose}
                aria-label="Close credential document"
              >
                ✕
              </button>
            </header>

            <div className="cert-sheet-body">
              <figure className="cert-sheet-figure">
                {showImage && certificate.image ? (
                  <ProgressiveImage
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    width={CERT_DIMENSIONS[certificate.image]?.width ?? 1600}
                    height={CERT_DIMENSIONS[certificate.image]?.height ?? 1200}
                    sizes="(max-width: 768px) 90vw, 640px"
                    quality={85}
                    withPixels
                    onError={() => setFailedId(certificate.id)}
                  />
                ) : (
                  <div className="cert-sheet-placeholder" role="img" aria-label={`${certificate.title} credential document`}>
                    <span className="cert-sheet-mark">{certificate.issuer.split("·")[0].trim()}</span>
                    <span className="cert-sheet-mark-label">Credential document</span>
                    <span className="cert-sheet-mark-note">Scan on file</span>
                  </div>
                )}
              </figure>

              <div className="cert-sheet-info">
                <section className="cert-sheet-section">
                  <h3>About this credential</h3>
                  <p>{certificate.description}</p>
                </section>

                {certificate.skills && certificate.skills.length > 0 && (
                  <section className="cert-sheet-section">
                    <h3>Skills validated</h3>
                    <div className="pd-chip-wrap">
                      {certificate.skills.map((skill) => (
                        <span key={skill} className="pd-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                <section className="cert-sheet-section">
                  <h3>Credential details</h3>
                  <dl className="cert-sheet-facts">
                    <div>
                      <dt>Issuer</dt>
                      <dd>{certificate.issuer}</dd>
                    </div>
                    <div>
                      <dt>Issued</dt>
                      <dd>{certificate.year}</dd>
                    </div>
                    {certificate.category && (
                      <div>
                        <dt>Category</dt>
                        <dd>{certificate.category}</dd>
                      </div>
                    )}
                    {certificate.credentialId && (
                      <div>
                        <dt>Credential ID</dt>
                        <dd>{certificate.credentialId}</dd>
                      </div>
                    )}
                    {certificate.validUntil && (
                      <div>
                        <dt>Validity</dt>
                        <dd>{certificate.validUntil}</dd>
                      </div>
                    )}
                  </dl>
                </section>

                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-sheet-verify cursor-target"
                    data-cursor="VERIFY"
                  >
                    Verify credential <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return <></>;

  return createPortal(sheet, document.body);
}
