export default function TraceDivider() {
  const path = "M0,45 L200,45 L230,15 L400,15 L430,45 L620,45 L650,75 L900,75";
  const pads = [
    { x: 194, y: 39, on: true },
    { x: 394, y: 9, on: false },
    { x: 614, y: 39, on: true },
    { x: 880, y: 69, on: false },
  ];

  return (
    <div className="trace-wrap">
      <svg viewBox="0 0 900 90" preserveAspectRatio="none">
        <path className="trace-line" d={path} />
        <path className="trace-line live" d={path} />
        {pads.map((p, i) => (
          <rect
            key={i}
            className={`pad ${p.on ? "on" : ""}`}
            x={p.x}
            y={p.y}
            width="12"
            height="12"
            rx="2"
          />
        ))}
      </svg>
    </div>
  );
}
