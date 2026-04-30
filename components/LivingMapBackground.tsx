export function LivingMapBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="living-map-gradient absolute inset-0" />
      <div className="living-map-contours absolute inset-0" />
      <div className="living-map-nodes absolute inset-0">
        <span className="living-node left-[14%] top-[24%] [animation-delay:0s]" />
        <span className="living-node left-[31%] top-[64%] [animation-delay:1.1s]" />
        <span className="living-node left-[58%] top-[38%] [animation-delay:2.1s]" />
        <span className="living-node left-[76%] top-[57%] [animation-delay:0.6s]" />
      </div>
      <div className="living-map-flow absolute inset-0" />
    </div>
  );
}
