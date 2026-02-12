export default function Wave({
  flip = false,
  height = 120,
  topColor = "#EAF6FF",
  midColor = "#2aa8ff",
  bottomColor = "#0b67c2",
}) {
  return (
    <div style={{ transform: flip ? "rotate(180deg)" : "none", lineHeight: 0 }}>
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height }}
      >
        {/* Light layer */}
        <path
          d="M0,120 C240,60 480,180 720,120 C960,60 1200,160 1440,90 L1440,200 L0,200 Z"
          fill={topColor}
          opacity="0.9"
        />
        {/* Mid layer */}
        <path
          d="M0,140 C260,190 520,70 760,120 C1000,170 1220,120 1440,150 L1440,200 L0,200 Z"
          fill={midColor}
          opacity="0.35"
        />
        {/* Dark layer */}
        <path
          d="M0,160 C300,80 600,210 900,140 C1150,90 1320,150 1440,120 L1440,200 L0,200 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
