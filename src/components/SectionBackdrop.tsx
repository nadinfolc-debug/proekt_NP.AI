import { asset } from "../lib/asset";

const backdropSrc = asset("media/works/optimized/обо мне.webp");

/** Soft warm underlay shared across light page sections. */
export function SectionBackdrop() {
  return (
    <div className="section-backdrop" aria-hidden="true">
      <img className="section-backdrop-img" src={backdropSrc} alt="" loading="lazy" fetchPriority="low" decoding="async" />
    </div>
  );
}
