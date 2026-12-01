import React from "react";
import { StackLayer } from "../../utils/detail";

interface StackMapProps {
  layers: StackLayer[];
  diagram?: string;
  summary?: string;
}

export default function StackMap({ layers, diagram, summary }: StackMapProps): React.JSX.Element {
  if (layers.length === 0 && !diagram) {
    return (
      <div className="pd-empty">
        <span className="pd-empty-title">Stack map pending</span>
        <p>Technology layers will appear once the stack is documented.</p>
      </div>
    );
  }

  return (
    <div className="pd-stack-wrap">
      {summary && <p className="pd-prose pd-stack-summary">{summary}</p>}

      {diagram && (
        <figure className="pd-stack-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={diagram} alt="Architecture diagram" loading="lazy" />
        </figure>
      )}

      <div className="pd-stack-map" role="list" aria-label="Technology layers">
        {layers.map((layer, index) => (
          <React.Fragment key={layer.id}>
            <div className="pd-stack-layer" role="listitem">
              <div className="pd-stack-head">
                <span className="pd-stack-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h4 className="pd-stack-title">{layer.label}</h4>
                  <p className="pd-stack-desc">{layer.description}</p>
                </div>
              </div>
              <div className="pd-stack-nodes">
                {layer.items.map((item) => (
                  <span key={item} className="pd-stack-node">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {index < layers.length - 1 && (
              <span className="pd-stack-arrow" aria-hidden="true">
                ↓
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
