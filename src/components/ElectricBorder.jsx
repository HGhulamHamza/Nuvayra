import { useEffect, useId, useLayoutEffect, useRef } from "react";


const ElectricBorder = ({
  children,
  color = "#6C1C70",
  speed = 1,
  chaos = 1,
  thickness = 2,
  className,
  style
}) => {
  const rawId = useId().replace(/[:]/g, "");
  const filterId = `electric-filter-${rawId}`;
  const svgRef = useRef(null);
  const rootRef = useRef(null);
  const strokeRef = useRef(null);

  const update = () => {
    const host = rootRef.current;
    const svg = svgRef.current;
    if (!host || !svg) return;

    if (strokeRef.current) {
      strokeRef.current.style.filter = `url(#${filterId})`;
    }

    const width = host.clientWidth || 1;
    const height = host.clientHeight || 1;

    svg
      .querySelectorAll("animate")
      .forEach(a => a.setAttribute("dur", `${6 / speed}s`));

    const disp = svg.querySelector("feDisplacementMap");
    if (disp) disp.setAttribute("scale", `${28 * chaos}`);
  };

  useEffect(update, [speed, chaos]);

  useLayoutEffect(() => {
    const ro = new ResizeObserver(update);
    ro.observe(rootRef.current);
    update();
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`electric-border ${className || ""}`}
      style={{
        "--electric-border-color": color,
        "--eb-border-width": `${thickness}px`,
        ...style
      }}
    >
      <svg ref={svgRef} className="eb-svg">
        <defs>
          <filter id={filterId} x="-200%" y="-200%" width="500%" height="500%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.02"
              numOctaves="8"
              seed="2"
            />
            <feDisplacementMap
              in="SourceGraphic"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="eb-layers">
        <div ref={strokeRef} className="eb-stroke" />
        <div className="eb-glow-1" />
        <div className="eb-glow-2" />
        <div className="eb-bg-glow" />
      </div>

      <div className="eb-content">{children}</div>
      <style>
        {`
        .electric-border {
  position: relative;
  border-radius: inherit;
  isolation: isolate;
}

.eb-svg {
  position: fixed;
  left: -9999px;
  top: -9999px;
  opacity: 0;
}

.eb-content {
  position: relative;
  z-index: 1;
  border-radius: inherit;
}

.eb-layers {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
}

.eb-stroke,
.eb-glow-1,
.eb-glow-2,
.eb-bg-glow {
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.eb-stroke {
  border: var(--eb-border-width) solid var(--electric-border-color);
}

.eb-glow-1 {
  border: var(--eb-border-width) solid var(--electric-border-color);
  opacity: 0.5;
  filter: blur(2px);
}

.eb-glow-2 {
  border: var(--eb-border-width) solid var(--electric-border-color);
  opacity: 0.35;
  filter: blur(6px);
}

.eb-bg-glow {
  z-index: -1;
  filter: blur(36px);
  opacity: 0.25;
  background: radial-gradient(
    circle,
    var(--electric-border-color),
    transparent 70%
  );
}
`}
      </style>
    </div>
  );
};

export default ElectricBorder;
