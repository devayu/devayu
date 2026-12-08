import type { Ref } from "react";
import type { FlowLabels, FlowPart, FlowProject } from "./FlowStage";

// Each step pours into its own vessel, shaped like the thing it explains. The words are laid out
// by CSS; every [data-vessel] box is measured by FlowStage and the water's springs aim at it, so
// the water always fits the words, at any width and while the step scrolls.
//   data-vessel      this box holds water
//   data-r           its corner (clamped to a round end)
//   data-bleed       "x": runs past both sides; "down": runs past the bottom (a sea)
//   data-slot        which body of water fills it (one per step), when that matters
//   data-delay       ms before its water starts to pour in

export type FlowForm = "vessels" | "shore" | "deep" | "swell" | "cascade" | "column" | "pieces";

type Props = { step: FlowProject; index: number; count: number; labels: FlowLabels; onBack: () => void; headRef: Ref<HTMLHeadingElement> };

function Top({ step, index, labels, onBack }: Pick<Props, "step" | "index" | "labels" | "onBack">) {
  return (
    <div className="flow-detail-top">
      <button type="button" className="flow-back" onClick={onBack}>
        <span aria-hidden>←</span> {labels.back}
      </button>
      <p className="flow-detail-meta">
        {String(index + 1).padStart(2, "0")} · {step.meta}
      </p>
    </div>
  );
}

function Title({ step, headRef, lead = true }: { step: FlowProject; headRef: Ref<HTMLHeadingElement>; lead?: boolean }) {
  return (
    <>
      <h2 id="flow-detail-title" ref={headRef} tabIndex={-1} className="flow-detail-title">
        {step.title}
      </h2>
      {lead ? <p className="flow-detail-lead">{step.description}</p> : null}
    </>
  );
}

function Part({ part }: { part: FlowPart }) {
  return (
    <div className="flow-part">
      <h3 className="label">{part.label}</h3>
      {part.text ? <p>{part.text}</p> : null}
      {part.list ? (
        <ul>
          {part.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Try({ step, labels }: { step: FlowProject; labels: FlowLabels }) {
  if (!step.try) return null;
  return (
    <div className="flow-part flow-try">
      <h3 className="label">{labels.try}</h3>
      {step.tryTouch ? (
        <>
          <p className="flow-try-pointer">{step.try}</p>
          <p className="flow-try-touch">{step.tryTouch}</p>
        </>
      ) : (
        <p>{step.try}</p>
      )}
      {step.links?.length ? (
        <p className="flow-detail-links">
          {step.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label} <span aria-hidden>→</span>
            </a>
          ))}
        </p>
      ) : null}
    </div>
  );
}

export default function FlowStep(props: Props) {
  const { step, index, count, labels, headRef } = props;
  const [water, screen] = step.parts;
  const top = <Top {...props} />;

  switch (step.form) {
    // same water, three shapes: a tall glass, a wide bowl, a drop
    case "vessels":
      return (
        <div className="flow-form fv">
          {top}
          <Title step={step} headRef={headRef} />
          <div className="fv-set">
            <div className="fv-glass" data-vessel data-r="44">
              <Part part={water} />
            </div>
            <div className="fv-bowl" data-vessel data-r="96" data-delay="90">
              <Part part={screen} />
            </div>
            <div className="fv-drop" data-vessel data-r="999" data-delay="180">
              <Try step={step} labels={labels} />
            </div>
          </div>
        </div>
      );

    // the words on dry ground, the sea coming in under them: the tide line is the edge of the page
    case "shore":
      return (
        <div className="flow-form fs">
          <div className="fs-land">
            {top}
            <Title step={step} headRef={headRef} />
            <div className="fs-cols">
              <Part part={water} />
              <Part part={screen} />
            </div>
          </div>
          <div className="fs-sea" data-vessel data-r="0" data-bleed="x down">
            <Try step={step} labels={labels} />
          </div>
        </div>
      );

    // one big deep pool, the words kept to one side so there's open water to look into
    case "deep":
      return (
        <div className="flow-form fd">
          <div className="fd-pool" data-vessel data-r="56">
            <div className="fd-col">
              {top}
              <Title step={step} headRef={headRef} />
              <Part part={water} />
              <Part part={screen} />
              <Try step={step} labels={labels} />
            </div>
          </div>
        </div>
      );

    // this step's channel holds nearly all the water; every other step is a sliver
    case "swell":
      return (
        <div className="flow-form fw">
          {top}
          <Title step={step} headRef={headRef} lead={false} />
          <div className="fw-stack">
            {Array.from({ length: count }, (_, i) =>
              i === index ? (
                <div key={i} className="fw-big" data-vessel data-slot={i} data-r="30">
                  <p className="flow-detail-lead">{step.description}</p>
                  <div className="fw-cols">
                    <Part part={water} />
                    <Part part={screen} />
                  </div>
                  <Try step={step} labels={labels} />
                </div>
              ) : (
                <div key={i} className="fw-thin" data-vessel data-slot={i} data-r="5" aria-hidden />
              )
            )}
          </div>
        </div>
      );

    // three basins stepping down, filled one after another, like water poured down stairs
    case "cascade":
      return (
        <div className="flow-form fc">
          {top}
          <Title step={step} headRef={headRef} />
          <div className="fc-steps">
            <div className="fc-1" data-vessel data-r="32" data-delay="0">
              <Part part={water} />
            </div>
            <div className="fc-2" data-vessel data-r="32" data-delay="260">
              <Part part={screen} />
            </div>
            <div className="fc-3" data-vessel data-r="999" data-delay="520">
              <Try step={step} labels={labels} />
            </div>
          </div>
        </div>
      );

    // a single calm reading column, dry margins either side
    case "column":
      return (
        <div className="flow-form fr">
          <div className="fr-page" data-vessel data-r="28">
            {top}
            <Title step={step} headRef={headRef} />
            <Part part={water} />
            <Part part={screen} />
            <Try step={step} labels={labels} />
          </div>
        </div>
      );

    // the one body of water broken into small jobs: a pool for each thing it does on the site
    case "pieces": {
      const site = step.parts.find((p) => p.list);
      return (
        <div className="flow-form fp">
          {top}
          <Title step={step} headRef={headRef} />
          <div className="fp-sketch">
            <Part part={water} />
          </div>
          {site ? (
            <div className="fp-site">
              <h3 className="label">{site.label}</h3>
              <ul className="fp-grid">
                {site.list!.map((item, i) => (
                  <li key={item} data-vessel data-r="24" data-delay={String(i * 70)}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="fp-try" data-vessel data-r="999" data-delay="400">
            <Try step={step} labels={labels} />
          </div>
        </div>
      );
    }
  }
}
